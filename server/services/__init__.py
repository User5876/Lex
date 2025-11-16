"""Lightweight services package initializer.

Avoid importing heavy submodules at package import time (faiss/numpy/scikit-learn may import
native libraries that can crash the interpreter in some environments). Submodules should be
imported explicitly by callers (e.g. `from server.services import storage` will import the
`server.services.storage` submodule on demand).
"""

__all__ = [
	"ollama_client",
	"gemini_client",
    "embeddings_client",
	"chunker",
	"faiss_store",
	"storage",
	"ocr",
]
