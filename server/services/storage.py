import os
import shutil
import uuid
import json
from pathlib import Path


BASE = Path(__file__).resolve().parent.parent / "storage" / "documents"


def new_doc_id() -> str:
    return uuid.uuid4().hex


def ensure_doc_dir(doc_id: str) -> Path:
    p = BASE / doc_id
    p.mkdir(parents=True, exist_ok=True)
    return p


def save_original(doc_id: str, filename: str, content: bytes) -> str:
    docdir = ensure_doc_dir(doc_id)
    orig_dir = docdir / "original"
    orig_dir.mkdir(exist_ok=True)
    path = orig_dir / filename
    with open(path, 'wb') as f:
        f.write(content)
    return str(path)


def save_text(doc_id: str, text: str) -> str:
    docdir = ensure_doc_dir(doc_id)
    text_dir = docdir / "text"
    text_dir.mkdir(exist_ok=True)
    path = text_dir / "extracted.txt"
    with open(path, 'w', encoding='utf-8') as f:
        f.write(text)
    return str(path)


def save_chunks(doc_id: str, chunks: list) -> str:
    docdir = ensure_doc_dir(doc_id)
    chunks_dir = docdir / "chunks"
    chunks_dir.mkdir(exist_ok=True)
    path = chunks_dir / "chunks.json"
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(chunks, f, ensure_ascii=False, indent=2)
    return str(path)


def save_summary(doc_id: str, summary: str) -> str:
    docdir = ensure_doc_dir(doc_id)
    summary_dir = docdir / "summary"
    summary_dir.mkdir(exist_ok=True)
    path = summary_dir / "ai_summary.txt"
    with open(path, 'w', encoding='utf-8') as f:
        f.write(summary)
    return str(path)


def save_citations(doc_id: str, citations: dict) -> str:
    docdir = ensure_doc_dir(doc_id)
    cit_dir = docdir / "citations"
    cit_dir.mkdir(exist_ok=True)
    path = cit_dir / "citations.json"
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(citations, f, ensure_ascii=False, indent=2)
    return str(path)


def list_documents() -> list:
    if not BASE.exists():
        return []
    docs = []
    for d in BASE.iterdir():
        if d.is_dir():
            docs.append(d.name)
    return docs


def delete_document(doc_id: str):
    p = BASE / doc_id
    if p.exists():
        shutil.rmtree(p)


def read_file(doc_id: str, relpath: str) -> bytes:
    p = BASE / doc_id / relpath
    if not p.exists():
        raise FileNotFoundError(str(p))
    with open(p, 'rb') as f:
        return f.read()
