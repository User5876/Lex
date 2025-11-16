"""OpenAI embeddings client for server-side FAISS indexing."""
import os
import requests
from typing import List
from server.services import config_store

OPENAI_EMBED_URL = "https://api.openai.com/v1/embeddings"
DEFAULT_MODEL = "text-embedding-3-small"

_api_key = os.environ.get("OPENAI_API_KEY") or config_store.get_setting("OPENAI_API_KEY", "")


def set_api_key(key: str):
    global _api_key
    _api_key = key
    config_store.set_setting("OPENAI_API_KEY", key)


def validate_api_key(key: str) -> bool:
    try:
        headers = {"Authorization": f"Bearer {key}", "Content-Type": "application/json"}
        body = {"model": DEFAULT_MODEL, "input": "test"}
        resp = requests.post(OPENAI_EMBED_URL, json=body, headers=headers, timeout=(5, 10))
        return resp.ok
    except Exception:
        return False


def embed(text: str, model: str = DEFAULT_MODEL) -> List[float]:
    """Return embedding vector for text using OpenAI embeddings API. Returns [] on error."""
    global _api_key
    if not _api_key:
        # attempt to load from config
        _api_key = config_store.get_setting("OPENAI_API_KEY", "")
    if not _api_key:
        print("embeddings_client: OpenAI API key not configured")
        return []

    try:
        headers = {"Authorization": f"Bearer {_api_key}", "Content-Type": "application/json"}
        body = {"model": model, "input": text}
        resp = requests.post(OPENAI_EMBED_URL, json=body, headers=headers, timeout=(5, 30))
        resp.raise_for_status()
        data = resp.json()
        # Data shape: { data: [ { embedding: [...] } ], ... }
        if "data" in data and isinstance(data["data"], list) and len(data["data"]) > 0:
            return data["data"][0].get("embedding", []) or []
        return []
    except Exception as e:
        print(f"embeddings_client.embed error: {e}")
        return []
