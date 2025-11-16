import os
import json
import math
from typing import List, Dict


# Defer importing faiss until it's actually needed to avoid importing heavy native
# libraries (which may pull in NumPy) during application startup.
faiss = None
FAISS_AVAILABLE = False


def _get_faiss():
    """Attempt to import faiss on first use and cache the result.

    Returns the faiss module or None if not available.
    """
    global faiss, FAISS_AVAILABLE
    if faiss is not None or FAISS_AVAILABLE:
        return faiss
    try:
        import faiss as _faiss
        faiss = _faiss
        FAISS_AVAILABLE = True
    except Exception:
        faiss = None
        FAISS_AVAILABLE = False
    return faiss


class FaissStore:
    """Wrapper vector store.

    If FAISS is available it uses faiss.IndexFlatIP with L2 normalization as an approximate cosine search.
    Otherwise it falls back to an in-memory pure-Python store and performs dot-product search
    on normalized vectors. This avoids importing NumPy at module import time and keeps
    the service runnable in environments where NumPy causes issues.
    """

    def __init__(self, path: str, dim: int):
        self.path = path
        self.dim = dim
        dirpath = os.path.dirname(path) or '.'
        os.makedirs(dirpath, exist_ok=True)
        self.metadatas: List[Dict] = []
        self.vectors: List[List[float]] = []  # list of normalized vectors

        # Try to initialize a FAISS index only if faiss is available at runtime.
        _faiss = _get_faiss()
        if _faiss is not None:
            try:
                if os.path.exists(self.path):
                    self.index = _faiss.read_index(self.path)
                else:
                    self.index = _faiss.IndexFlatIP(dim)
            except Exception:
                self.index = _faiss.IndexFlatIP(dim)

    def _normalize_vector(self, vec: List[float]) -> List[float]:
        # Accept numeric vectors or nested lists/tuples (some embedder clients
        # sometimes return nested lists like [[0.1, 0.2, ...]]). Flatten one
        # or more levels and coerce items to floats where possible.
        def _flatten(x):
            if x is None:
                return
            if isinstance(x, (list, tuple)):
                for y in x:
                    yield from _flatten(y)
            else:
                yield x

        flat = []
        # If vec is a single scalar, treat as single-element vector
        if not isinstance(vec, (list, tuple)):
            flat = [vec]
        else:
            for item in _flatten(vec):
                flat.append(item)

        # Coerce to floats, skipping non-numeric entries
        nums = []
        for v in flat:
            try:
                nums.append(float(v))
            except Exception:
                # skip values that cannot be converted
                continue

        if not nums:
            # fallback to zero-vector of expected dim
            return [0.0 for _ in range(self.dim)]

        # compute L2 norm
        norm = math.sqrt(sum((x ** 2) for x in nums))
        if norm == 0:
            return [0.0 for _ in range(self.dim)]
        # normalize and ensure length dim
        out = [float(x) / norm for x in nums]
        if len(out) < self.dim:
            out.extend([0.0] * (self.dim - len(out)))
        elif len(out) > self.dim:
            out = out[: self.dim]
        return out

    def add(self, vectors: List[List[float]], metadatas: List[Dict]):
        if not vectors:
            return

        # normalize and pad/trim vectors
        normalized = [self._normalize_vector(v) for v in vectors]

        _faiss = _get_faiss()
        if _faiss is not None and hasattr(self, 'index'):
            # If faiss is available, try to use numpy for speed, but import numpy lazily
            try:
                import numpy as np
                arr = np.array(normalized).astype('float32')
                # ensure normalized already, but call faiss.normalize_L2 for safety
                _faiss.normalize_L2(arr)
                try:
                    self.index.add(arr)
                except Exception as e:
                    print(f"Error adding to FAISS index: {e}")
                    # fallback to python list storage
                    self.vectors.extend(normalized)
            except Exception:
                # numpy import failed or faiss add failed; fallback to python storage
                self.vectors.extend(normalized)
        else:
            # pure python storage
            self.vectors.extend(normalized)

        self.metadatas.extend(metadatas)

    def search(self, vector: List[float], top_k: int = 5):
        # normalize query
        q = self._normalize_vector(vector)

        results = []
        _faiss = _get_faiss()
        if _faiss is not None and hasattr(self, 'index'):
            try:
                import numpy as np
                arr = np.array([q]).astype('float32')
                _faiss.normalize_L2(arr)
                D, I = self.index.search(arr, top_k)
                for score, idx in zip(D[0], I[0]):
                    if idx < 0 or idx >= len(self.metadatas):
                        continue
                    m = self.metadatas[idx].copy()
                    m['score'] = float(score)
                    results.append(m)
                return results
            except Exception:
                # fallback to python implementation
                pass

        # pure-Python dot-product search (vectors are normalized)
        if not self.vectors:
            return []

        sims = []
        for idx, v in enumerate(self.vectors):
            # dot product
            s = sum((float(a) * float(b) for a, b in zip(v, q)))
            sims.append((s, idx))

        sims.sort(key=lambda x: -x[0])
        for s, idx in sims[:top_k]:
            if idx < 0 or idx >= len(self.metadatas):
                continue
            m = self.metadatas[idx].copy()
            m['score'] = float(s)
            results.append(m)

        return results

    def save(self):
        # persist index and metadata
        _faiss = _get_faiss()
        if _faiss is not None and hasattr(self, 'index'):
            try:
                _faiss.write_index(self.index, self.path)
            except Exception:
                pass
        else:
            # save python vectors to json (fallback)
            try:
                vec_path = self.path + '.vectors.json'
                with open(vec_path, 'w', encoding='utf-8') as f:
                    json.dump(self.vectors, f)
            except Exception:
                pass

        meta_path = self.path + '.meta.json'
        try:
            with open(meta_path, 'w', encoding='utf-8') as f:
                json.dump(self.metadatas, f, ensure_ascii=False, indent=2)
        except Exception:
            pass

    def load_meta(self):
        meta_path = self.path + '.meta.json'
        if os.path.exists(meta_path):
            try:
                with open(meta_path, 'r', encoding='utf-8') as f:
                    self.metadatas = json.load(f)
            except Exception:
                self.metadatas = []
