from .documents import router as documents
from .rag import router as rag
from .files import router as files
from .ollama_pdf import router as ollama_pdf

__all__ = ["documents", "rag", "files", "ollama_pdf"]
