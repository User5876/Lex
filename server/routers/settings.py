"""Settings router: endpoints for configuring runtime settings like Gemini API key."""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from server.services import config_store
from server.services import gemini_client
from server.services import embeddings_client
import logging

logger = logging.getLogger(__name__)
router = APIRouter()


class GeminiKeyUpdate(BaseModel):
    apiKey: str


class OpenAIKeyUpdate(BaseModel):
    apiKey: str


@router.post("/set-gemini-key")
def set_gemini_key(payload: GeminiKeyUpdate):
    """Validate and store the Gemini API key server-side (local dev only)."""
    key = payload.apiKey.strip()
    if not key:
        raise HTTPException(status_code=400, detail="apiKey is required")

    # Validate key with gemini_client
    try:
        ok = gemini_client.validate_api_key(key)
    except Exception as e:
        logger.error(f"Gemini validation failure: {e}")
        ok = False

    if not ok:
        raise HTTPException(status_code=400, detail="Gemini API key validation failed")

    # Persist key locally and set runtime key
    try:
        config_store.set_setting("GEMINI_API_KEY", key)
        gemini_client.set_api_key(key)
    except Exception as e:
        logger.error(f"Failed to persist gemini key: {e}")
        raise HTTPException(status_code=500, detail="Failed to save Gemini API key")

    return {"success": True, "message": "Gemini API key validated and saved"}


@router.get("/settings")
def get_settings():
    # Return non-sensitive settings only; do not return API keys
    return {
        "ai_provider": "gemini or ollama",
        "geminiConfigured": bool(config_store.get_setting("GEMINI_API_KEY")),
        "openAIConfigured": bool(config_store.get_setting("OPENAI_API_KEY")),
    }


@router.post("/set-openai-key")
def set_openai_key(payload: OpenAIKeyUpdate):
    key = payload.apiKey.strip()
    if not key:
        raise HTTPException(status_code=400, detail="apiKey is required")

    try:
        ok = embeddings_client.validate_api_key(key)
    except Exception as e:
        logger.error(f"OpenAI validation failure: {e}")
        ok = False

    if not ok:
        raise HTTPException(status_code=400, detail="OpenAI API key validation failed")

    try:
        embeddings_client.set_api_key(key)
    except Exception as e:
        logger.error(f"Failed to persist OpenAI key: {e}")
        raise HTTPException(status_code=500, detail="Failed to save OpenAI API key")

    return {"success": True, "message": "OpenAI API key validated and saved"}
