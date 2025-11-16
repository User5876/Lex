"""
Ollama PDF Analysis Router
Endpoint for analyzing PDF files using local Ollama LLM
"""

from fastapi import APIRouter, UploadFile, File, HTTPException, Query
from pydantic import BaseModel
import logging
import os
from server.services import storage, faiss_store, chunker
from server.services import embeddings_client
from server.services.pdf_ollama_processor import OllamaPDFProcessor

# Support multiple LLM backends. Set AI_PROVIDER env var to 'gemini' to use Gemini.
AI_PROVIDER = os.environ.get("AI_PROVIDER", "ollama").lower()
if AI_PROVIDER == "gemini":
    try:
        from server.services import gemini_client as llm_client
    except Exception:
        # Fallback to ollama_client if gemini client not available
        from server.services import ollama_client as llm_client
else:
    from server.services import ollama_client as llm_client
import os
import json

logger = logging.getLogger(__name__)
router = APIRouter()

# Initialize processor
pdf_processor = OllamaPDFProcessor(ollama_client=llm_client)


class OllamaPDFAnalysisResponse(BaseModel):
    doc_id: str
    file_name: str
    status: str
    analysis: dict
    extraction_method: str
    processing_time: float


@router.post("/analyze-pdf-ollama")
async def analyze_pdf_with_ollama(file: UploadFile = File(...)):
    """
    Upload and analyze PDF using Ollama.
    
    - Extracts text from PDF (digital or OCR)
    - Generates summary
    - Extracts key information
    - Performs risk analysis
    - Identifies clauses
    - Stores results for RAG queries
    """
    import time
    start_time = time.time()
    
    try:
        # Read PDF file
        pdf_content = await file.read()
        if not file.filename.lower().endswith('.pdf'):
            raise HTTPException(status_code=400, detail="File must be a PDF")
        
        # Extract text from PDF
        logger.info(f"Extracting text from {file.filename}")
        text = pdf_processor.extract_pdf_text_hybrid(pdf_content)
        
        if not text or len(text.split()) < 10:
            raise HTTPException(
                status_code=400,
                detail="Could not extract sufficient text from PDF. Try converting to DOCX."
            )
        
        # Perform comprehensive analysis
        logger.info("Performing Ollama analysis")
        analysis_results = pdf_processor.perform_full_analysis(text)
        
        # Create document entry
        doc_id = storage.new_doc_id()
        storage.save_original(doc_id, file.filename, pdf_content)
        storage.save_text(doc_id, text)
        
        # Chunk text for RAG
        chunks = chunker.chunk_text(text)
        storage.save_chunks(doc_id, chunks)
        
        # Create embeddings for RAG using configured embeddings provider
        vectors = []
        metas = []
        for c in chunks:
            emb = embeddings_client.embed(c['text'])
            if emb:
                vectors.append(emb)
                metas.append({"chunk_id": c['chunk_id'], "text": c['text']})
        
        # Build FAISS index
        if vectors:
            dim = len(vectors[0])
            faiss_path = os.path.join(str(storage.ensure_doc_dir(doc_id)), 'chunks', 'faiss.index')
            fa = faiss_store.FaissStore(faiss_path, dim)
            fa.add(vectors, metas)
            fa.save()
            logger.info(f"FAISS index created for document {doc_id}")
        
        # Save analysis results
        analysis_dir = storage.ensure_doc_dir(doc_id) / 'analysis'
        analysis_dir.mkdir(exist_ok=True)
        
        with open(analysis_dir / 'ollama_analysis.json', 'w', encoding='utf-8') as f:
            json.dump(analysis_results, f, indent=2, ensure_ascii=False)
        
        # Save summary for quick access
        summary = analysis_results.get('summary', 'Analysis complete')
        storage.save_summary(doc_id, summary)
        
        processing_time = time.time() - start_time
        
        return {
            "doc_id": doc_id,
            "file_name": file.filename,
            "status": "success",
            "analysis": {
                "structure": analysis_results.get('structure', {}),
                "summary": summary,
                "key_information": analysis_results.get('key_information', {}),
                "risk_analysis": analysis_results.get('risk_analysis', {}),
                "clauses": analysis_results.get('clauses', {}),
            },
            "extraction_method": "hybrid (digital + OCR fallback)",
            "chunks_created": len(chunks),
            "processing_time": f"{processing_time:.2f}s"
        }
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"PDF analysis error: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@router.get("/ollama-status")
def check_ollama_status():
    """Check if Ollama is running and available."""
    try:
        # Check availability of the configured LLM backend
        try:
            if hasattr(llm_client, 'is_available'):
                is_available = llm_client.is_available()
            else:
                test_emb = llm_client.embed("test")
                is_available = test_emb is not None
        except Exception as e:
            is_available = False

        provider_name = AI_PROVIDER or "ollama"
        return {
            "status": "available" if is_available else "unavailable",
            "available": is_available,
            "message": f"{provider_name} is running and ready for PDF analysis" if is_available else f"{provider_name} is not available"
        }
    except Exception as e:
        logger.error(f"Ollama status check failed: {e}")
        return {
            "status": "error",
            "available": False,
            "error": str(e),
            "message": "Failed to connect to Ollama. Please start Ollama service."
        }


@router.post("/reanalyze-pdf-ollama/{doc_id}")
def reanalyze_pdf_with_ollama(doc_id: str):
    """
    Re-analyze existing PDF with Ollama.
    Useful if analysis parameters or model changes.
    """
    try:
        # Get stored document
        docs = storage.list_documents()
        if doc_id not in docs:
            raise HTTPException(status_code=404, detail="Document not found")
        
        doc_dir = storage.ensure_doc_dir(doc_id)
        
        # Get text
        text_path = doc_dir / 'text.txt'
        if not text_path.exists():
            raise HTTPException(status_code=404, detail="Document text not found")
        
        text = text_path.read_text(encoding='utf-8')
        
        # Perform analysis
        logger.info(f"Re-analyzing document {doc_id} with Ollama")
        analysis_results = pdf_processor.perform_full_analysis(text)
        
        # Save results
        analysis_dir = analysis_dir = doc_dir / 'analysis'
        analysis_dir.mkdir(exist_ok=True)
        
        with open(analysis_dir / 'ollama_analysis.json', 'w', encoding='utf-8') as f:
            json.dump(analysis_results, f, indent=2, ensure_ascii=False)
        
        summary = analysis_results.get('summary', 'Analysis complete')
        storage.save_summary(doc_id, summary)
        
        return {
            "doc_id": doc_id,
            "status": "success",
            "message": "Document re-analyzed with Ollama",
            "analysis": analysis_results
        }
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Re-analysis error: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Re-analysis failed: {str(e)}")


@router.get("/pdf-analysis/{doc_id}")
def get_pdf_analysis(doc_id: str):
    """Retrieve analysis results for a PDF."""
    try:
        docs = storage.list_documents()
        if doc_id not in docs:
            raise HTTPException(status_code=404, detail="Document not found")
        
        doc_dir = storage.ensure_doc_dir(doc_id)
        analysis_dir = doc_dir / 'analysis'
        
        if not analysis_dir.exists():
            raise HTTPException(status_code=404, detail="No analysis found for this document")
        
        analysis_path = analysis_dir / 'ollama_analysis.json'
        if not analysis_path.exists():
            raise HTTPException(status_code=404, detail="Analysis file not found")
        
        with open(analysis_path, 'r', encoding='utf-8') as f:
            analysis = json.load(f)
        
        return {
            "doc_id": doc_id,
            "status": "success",
            "analysis": analysis
        }
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Get analysis error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to retrieve analysis: {str(e)}")
