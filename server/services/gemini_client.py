import os
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry
import typing

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models"


def _get_session():
    session = requests.Session()
    retry_strategy = Retry(
        total=2,
        connect=2,
        backoff_factor=0.5,
        status_forcelist=[429, 500, 502, 503, 504],
    )
    adapter = HTTPAdapter(max_retries=retry_strategy)
    session.mount("http://", adapter)
    session.mount("https://", adapter)
    return session


_session = None


def _get_session_singleton():
    global _session
    if _session is None:
        _session = _get_session()
    return _session


def generate(prompt: str, model: str = "gemini-2.0-flash") -> str:
    """Call Gemini generateContent endpoint. Returns text response or empty string on error."""
    try:
        if not GEMINI_API_KEY:
            raise RuntimeError("GEMINI_API_KEY not configured. Set it via set_api_key() or environment variable")

        url = f"{GEMINI_BASE}/{model}:generateContent?key={GEMINI_API_KEY}"
        body = {
            "prompt": {
                "text": prompt
            },
            # a minimal generation config; callers can trim prompts if necessary
            "temperature": 0.2,
            "maxOutputTokens": 800,
        }

        session = _get_session_singleton()
        resp = session.post(url, json=body, timeout=(5, 60))
        resp.raise_for_status()
        data = resp.json()
        # Try to extract text from the standard fields
        # Response shapes may vary; be permissive
        candidates = data.get("candidates") or []
        if candidates and isinstance(candidates, list):
            first = candidates[0]
            # modern GenAI returns text in content.parts[].text
            content = first.get("content") or {}
            parts = content.get("parts") or []
            if parts and isinstance(parts, list):
                return parts[0].get("text", "") or ""

        # Fallback to top-level text fields
        return data.get("output") or data.get("text") or ""

    except requests.exceptions.RequestException as e:
        print(f"Warning: Gemini connection failed: {e}")
        return ""
    except Exception as e:
        print(f"Gemini generate error: {e}")
        return ""


def set_api_key(key: str):
    """Set the Gemini API key at runtime (stores in module variable)."""
    global GEMINI_API_KEY
    GEMINI_API_KEY = key


def validate_api_key(key: str) -> bool:
    """Validate the provided API key by making a short test generation call."""
    try:
        url = f"{GEMINI_BASE}/gemini-2.0-flash:generateContent?key={key}"
        body = {
            "prompt": {"text": "Say OK"},
            "temperature": 0.0,
            "maxOutputTokens": 5,
        }
        session = _get_session_singleton()
        resp = session.post(url, json=body, timeout=(5, 10))
        return resp.ok
    except Exception:
        return False


def embed(text: str, model: str = "") -> typing.List[float]:
    """Embedding is not implemented for Gemini in this lightweight adapter.
    Return empty list so callers gracefully skip FAISS creation. If you want
    embeddings, provide an embedding provider and set up GEMINI embedding endpoint.
    """
    # TODO: implement embeddings using a proper embeddings model / provider
    print("gemini_client.embed: no embedding provider configured, returning empty vector")
    return []
