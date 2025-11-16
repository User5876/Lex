from fastapi import APIRouter, UploadFile, File, HTTPException
from server.services import storage, chunker, ollama_client, faiss_store, ocr as ocr_service
from server.services import simple_summarizer
from pathlib import Path
import os
import json
from typing import List

router = APIRouter()


@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    # create new doc id and save original
    doc_id = storage.new_doc_id()
    content = await file.read()
    storage.save_original(doc_id, file.filename, content)

    # extract text (handle PDF and text). Use hybrid approach: try digital first, fall back to OCR.
    text = ""
    if file.filename.lower().endswith('.pdf'):
        try:
            ocr = ocr_service.get_ocr_service()
            # hybrid method will attempt digital extraction and fall back to OCR when needed
            text = ocr.extract_text_from_pdf_hybrid(content) or ""
        except Exception as e:
            # fallback: try basic digital extraction and decode
            try:
                from PyPDF2 import PdfReader
                from io import BytesIO
                reader = PdfReader(BytesIO(content))
                pages = [p.extract_text() or "" for p in reader.pages]
                text = "\n\n".join(pages)
            except Exception:
                try:
                    text = content.decode('utf-8')
                except Exception:
                    text = ''
    else:
        try:
            text = content.decode('utf-8')
        except Exception:
            text = ''

    storage.save_text(doc_id, text)

    # chunk
    chunks = chunker.chunk_text(text)
    storage.save_chunks(doc_id, chunks)

    # embed and build FAISS
    vectors = []
    metas = []
    for c in chunks:
        emb = ollama_client.embed(c['text'])
        if not emb:
            emb = [0.0]
        vectors.append(emb)
        metas.append({"chunk_id": c['chunk_id'], "text": c['text']})

    # Get embedding dimension from first vector
    if vectors:
        dim = len(vectors[0])
    else:
        dim = 384  # default embedding size
    
    faiss_path = os.path.join(str(storage.ensure_doc_dir(doc_id)), 'chunks', 'faiss.index')
    fa = faiss_store.FaissStore(faiss_path, dim)
    if vectors:
        fa.add(vectors, metas)
        fa.save()
    
    # Generate initial summary
    try:
        system_prompt = (
            "You are a legal contract analysis model. Use ONLY retrieved chunks. Include citations [ref:chunk_id]. "
            "Do not hallucinate. If information is missing, say 'The document does not contain enough information.'"
        )
        summary_prompt = "Provide a concise legal summary of this document with key points, obligations, deadlines, and risks."
        
        if vectors and text:
            # Get top-5 chunks for summary
            test_emb = ollama_client.embed(summary_prompt)
            if test_emb:
                results = fa.search(test_emb, top_k=5)
                retrieved_texts = [f"[ref:{r['chunk_id']}]\n{r['text']}" for r in results]
                full_prompt = system_prompt + "\n\n" + "\n\n".join(retrieved_texts) + "\n\nUser Request:\n" + summary_prompt
                summary = ollama_client.generate(full_prompt)
            else:
                summary = f"Document uploaded successfully. {len(chunks)} chunks created."
        else:
            summary = f"Document uploaded successfully. {len(chunks)} chunks created."
        
        storage.save_summary(doc_id, summary or "Summary generation in progress...")
    except Exception as e:
        print(f"Warning: Could not generate summary: {e}")
        storage.save_summary(doc_id, f"Document with {len(chunks)} chunks processed.")
    
    return {"doc_id": doc_id, "chunks_count": len(chunks)}



@router.post("/{doc_id}/ocr")
def rerun_ocr(doc_id: str):
    """Re-run OCR/digital extraction for an existing document, re-chunk, re-embed, rebuild FAISS, and regenerate summary."""
    docs = storage.list_documents()
    if doc_id not in docs:
        raise HTTPException(status_code=404, detail="Document not found")

    doc_dir = storage.ensure_doc_dir(doc_id)
    orig_dir = doc_dir / 'original'
    if not orig_dir.exists():
        raise HTTPException(status_code=404, detail="Original file not found")

    # pick the first file in original/ as the source
    files = [p for p in orig_dir.iterdir() if p.is_file()]
    if not files:
        raise HTTPException(status_code=404, detail="No original files found")

    source_path = files[0]
    content = source_path.read_bytes()

    # Use hybrid extraction
    ocr = ocr_service.get_ocr_service()
    text = ocr.extract_text_from_pdf_hybrid(content) if source_path.suffix.lower() == '.pdf' else None
    if not text:
        # if not PDF or OCR failed, try basic decode
        try:
            text = content.decode('utf-8')
        except Exception:
            text = ''

    # Save extracted text
    storage.save_text(doc_id, text)

    # Re-chunk
    chunks = chunker.chunk_text(text)
    storage.save_chunks(doc_id, chunks)

    # Re-embed and rebuild FAISS
    vectors = []
    metas = []
    for c in chunks:
        emb = ollama_client.embed(c['text'])
        if not emb:
            emb = [0.0]
        vectors.append(emb)
        metas.append({"chunk_id": c['chunk_id'], "text": c['text']})

    if vectors:
        dim = len(vectors[0])
    else:
        dim = 384

    faiss_path = os.path.join(str(storage.ensure_doc_dir(doc_id)), 'chunks', 'faiss.index')
    fa = faiss_store.FaissStore(faiss_path, dim)
    if vectors:
        fa.add(vectors, metas)
        fa.save()

    # Regenerate summary (best-effort)
    try:
        system_prompt = (
            "You are a legal contract analysis model. Use ONLY retrieved chunks. Include citations [ref:chunk_id]. "
            "Do not hallucinate. If information is missing, say 'The document does not contain enough information.'"
        )
        summary_prompt = "Provide a concise legal summary of this document with key points, obligations, deadlines, and risks."
        if vectors and text:
            test_emb = ollama_client.embed(summary_prompt)
            if test_emb:
                results = fa.search(test_emb, top_k=5)
                retrieved_texts = [f"[ref:{r['chunk_id']}]\n{r['text']}" for r in results]
                full_prompt = system_prompt + "\n\n" + "\n\n".join(retrieved_texts) + "\n\nUser Request:\n" + summary_prompt
                summary = ollama_client.generate(full_prompt)
            else:
                summary = f"Document processed. {len(chunks)} chunks created."
        else:
            summary = f"Document processed. {len(chunks)} chunks created."
        storage.save_summary(doc_id, summary or "Summary generation in progress...")
    except Exception as e:
        print(f"Warning: Could not generate summary after OCR: {e}")
        storage.save_summary(doc_id, f"Document processed with {len(chunks)} chunks.")

    return {"doc_id": doc_id, "chunks_count": len(chunks), "ocr": True}


@router.get("/{doc_id}")
def get_document(doc_id: str):
    docs = storage.list_documents()
    if doc_id not in docs:
        raise HTTPException(status_code=404, detail="Document not found")
    # read basic metadata
    resp = {"doc_id": doc_id}
    try:
        with open(storage.ensure_doc_dir(doc_id) / 'chunks' / 'chunks.json', 'r', encoding='utf-8') as f:
            resp['chunks'] = json.load(f)
    except Exception:
        resp['chunks'] = []
    try:
        with open(storage.ensure_doc_dir(doc_id) / 'summary' / 'ai_summary.txt', 'r', encoding='utf-8') as f:
            resp['summary'] = f.read()
    except Exception:
        resp['summary'] = None
    return resp


@router.get("")
def list_docs():
    docs = storage.list_documents()
    return {"documents": docs}


@router.delete("/{doc_id}")
def delete_doc(doc_id: str):
    storage.delete_document(doc_id)
    return {"success": True}


@router.get("/{doc_id}/summary")
def get_summary(doc_id: str):
    try:
        p = storage.ensure_doc_dir(doc_id) / 'summary' / 'ai_summary.txt'
        with open(p, 'r', encoding='utf-8') as f:
            return {"summary": f.read()}
    except Exception:
        # If an AI-generated summary is not available, fall back to a simple extractive summarizer
        try:
            # Read extracted text if available
            text_p = storage.ensure_doc_dir(doc_id) / 'text' / 'extracted.txt'
            text = ''
            if text_p.exists():
                with open(text_p, 'r', encoding='utf-8') as f:
                    text = f.read()

            if not text:
                raise HTTPException(status_code=404, detail="Summary not found")

            summary = simple_summarizer.summarize(text, max_sentences=5)

            # Save fallback summary for future calls
            try:
                storage.save_summary(doc_id, summary)
            except Exception:
                pass

            return {"summary": summary}
        except HTTPException:
            raise
        except Exception:
            raise HTTPException(status_code=404, detail="Summary not available")
