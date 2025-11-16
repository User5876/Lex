
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from server.routers import settings as settings_router
from server.routers import documents, rag, files, ollama_pdf

logger = logging.getLogger(__name__)

app = FastAPI(title="LegalRAG API")


@app.on_event("startup")
async def ensure_storage_permissions():
    """Ensure the storage directory exists and is writable.

    If creation or a small write test fails, we log an informative message
    and do not crash the server — the `server/scripts/fix_server_permissions.ps1`
    helper can be used to grant the current user access on Windows.
    """
    try:
        # import lazily to avoid heavy imports at top-level
        from server.services import storage
        base = storage.BASE
        base.mkdir(parents=True, exist_ok=True)
        testfile = base / ".perm_test"
        testfile.write_text("ok")
        try:
            testfile.unlink()
        except Exception:
            pass
        logger.info(f"Storage directory ready: {base}")
    except Exception as e:
        logger.exception("Failed to ensure storage directory is writable: %s", e)
        logger.error(
            "If this is a permissions problem on Windows, run 'server\\scripts\\fix_server_permissions.ps1' as Administrator to grant the current user FullControl to the storage folder."
        )

# Add CORS middleware FIRST, before including routers
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(documents, prefix="/api/documents")
app.include_router(rag, prefix="/api/rag")
app.include_router(files, prefix="/api/files")
app.include_router(ollama_pdf, prefix="/api/ollama-pdf")
app.include_router(settings_router.router, prefix="/api/settings")

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.get("/api/settings")
def get_settings():
    return {
        "theme": "light",
        "language": "en",
        "summaryTone": "professional",
        "autoSummarize": True,
    }

@app.post("/api/settings")
def update_settings(settings: dict):
    # In a real app, you'd save these to a database
    # For now, just return success
    return {"success": True, "message": "Settings would be saved here"}
