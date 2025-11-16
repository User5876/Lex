from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from server.services import storage, ollama_client, faiss_store
import os
import json

router = APIRouter()


class RAGRequest(BaseModel):
    doc_id: str
    question: str


def build_system_prompt():
    return (
        "You are a legal contract analysis model. Use ONLY retrieved chunks. Include citations [ref:chunk_id]. "
        "Do not hallucinate. If information is missing, say 'The document does not contain enough information.'"
    )


def build_user_prompt():
    return "Provide a structured legal summary with overview, bullet points, obligations, deadlines, and risks."


@router.post("/answer")
def rag_answer(req: RAGRequest):
    # load faiss index and metadata
    docdir = storage.ensure_doc_dir(req.doc_id)
    faiss_path = os.path.join(docdir, 'chunks', 'faiss.index')
    meta_path = os.path.join(docdir, 'chunks', 'faiss.index.meta.json')
    if not os.path.exists(faiss_path + '.meta.json') and not os.path.exists(faiss_path):
        raise HTTPException(status_code=404, detail="Document or embeddings not found")

    # load chunks metadata
    with open(os.path.join(docdir, 'chunks', 'chunks.json'), 'r', encoding='utf-8') as f:
        chunks = json.load(f)

    # get embedding for question
    q_emb = ollama_client.embed(req.question)
    if not q_emb:
        raise HTTPException(status_code=500, detail="Failed to embed query")

    # load FAISS index and metadata
    # naive: rebuild a FaissStore with metadata
    dim = len(q_emb)
    fs = faiss_store.FaissStore(os.path.join(docdir, 'chunks', 'faiss.index'), dim)
    # load meta
    fs.load_meta()
    results = fs.search(q_emb, top_k=5)

    # build prompt using retrieved chunks only
    retrieved_texts = []
    retrieved_chunks = []
    for r in results:
        retrieved_texts.append(f"[ref:{r['chunk_id']}]\n" + r['text'])
        retrieved_chunks.append(r)

    if not retrieved_texts:
        # nothing retrieved
        return {"answer": "The document does not contain enough information.", "citations": [], "retrieved_chunks": []}

    system = build_system_prompt()
    user = build_user_prompt()

    prompt = system + "\n\n" + "\n\n".join(retrieved_texts) + "\n\nUser Request:\n" + req.question + "\n\n" + user

    generated = ollama_client.generate(prompt)
    # basic anti-hallucination: if generated doesn't reference [ref:, ask it to say not enough info
    if "[ref:" not in (generated or ""):
        generated = "The document does not contain enough information."

    # collect citations (return retrieved chunks as metadata)
    citations = [{"chunk_id": r['chunk_id'], "source_text": r['text']} for r in retrieved_chunks]

    # save summary
    storage.save_summary(req.doc_id, generated or "")
    storage.save_citations(req.doc_id, citations)

    return {"answer": generated, "citations": citations, "retrieved_chunks": retrieved_chunks}
