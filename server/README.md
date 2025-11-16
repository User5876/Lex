FastAPI backend for Legal RAG

Setup

1. Create a Python venv and install dependencies:

   python -m venv .venv
   .\.venv\Scripts\activate
   pip install -r requirements.txt

2. Ensure Ollama Mistral is available locally and running:

   ollama pull mistral
   ollama run mistral

3. Run the FastAPI server (from the repo root, NOT from this folder):

   # On Windows PowerShell, use the provided script:

   .\run_server.ps1

   # Or manually (from repo root):

   cd ..
   uvicorn server.main:app --reload --host 0.0.0.0 --port 8000

   # On Linux/WSL:

   ./run_server.sh

Comprehensive Features

- Document Processing: Upload PDF/TXT, auto-extract text
- Smart Chunking: ~800 token chunks with 150 token overlap
- Vector Search: FAISS with NumPy fallback (Windows compatible)
- RAG Pipeline: Retrieve top-5 chunks + generate answers with citations
- Anti-Hallucination: Forces citations or returns "document does not contain enough information"
- File Storage: Organized structure at storage/documents/<doc_id>/

Endpoints

GET /api/health # Health check
POST /api/documents/upload # Upload document (PDF or TXT)
GET /api/documents # List all documents
GET /api/documents/{doc_id} # Get document with chunks
DELETE /api/documents/{doc_id} # Delete document
GET /api/documents/{doc_id}/summary # Get AI summary
POST /api/rag/answer # Ask question (returns answer + citations)
GET /api/files/{doc_id}/{path:path} # Download stored files
GET /api/settings # Get settings
POST /api/settings # Update settings

Notes

- The server expects Ollama REST API at http://localhost:11434
- Uploaded documents are stored under server/storage/documents/<doc_id>/
- For Windows: FAISS optional; NumPy fallback is automatic
- For Linux/WSL/macOS: Install faiss-cpu for better performance
- First document upload takes 2-3 minutes (embeddings generation)
- RAG queries are fast: ~1 sec retrieval + ~10 sec generation
