import requests
import typing
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

OLLAMA_BASE = "http://localhost:11434/api"

# Create a session with connection pooling and retry strategy
def _get_session():
    session = requests.Session()
    # Use shorter timeout for connection establishment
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

def _get_ollama_session():
    global _session
    if _session is None:
        _session = _get_session()
    return _session


def generate(prompt: str, model: str = "mistral") -> str:
    try:
        body = {"model": model, "prompt": prompt, "stream": False}
        session = _get_ollama_session()
        resp = session.post(f"{OLLAMA_BASE}/generate", json=body, timeout=(5, 60))
        resp.raise_for_status()
        data = resp.json()
        # extract 'response' field per spec
        return data.get("response") or data.get("text") or ""
    except requests.exceptions.RequestException as e:
        print(f"Warning: Ollama connection failed: {e}")
        return ""


def embed(text: str, model: str = "mistral") -> typing.List[float]:
    try:
        body = {"model": model, "input": text}
        session = _get_ollama_session()
        resp = session.post(f"{OLLAMA_BASE}/embed", json=body, timeout=(5, 60))
        resp.raise_for_status()
        data = resp.json()
        return data.get("embedding") or data.get("embeddings") or []
    except requests.exceptions.RequestException as e:
        print(f"Warning: Ollama connection failed: {e}")
        return []
