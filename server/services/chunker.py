import re
from typing import List


def simple_tokenize(text: str) -> List[str]:
    # Very small heuristic: split on whitespace
    return re.findall(r"\S+", text)


def chunk_text(text: str, chunk_size_tokens: int = 800, overlap_tokens: int = 150):
    """Chunk text into pieces ~chunk_size_tokens with overlap."""
    paragraphs = [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]

    chunks = []
    current = []
    current_tokens = 0
    token_cache = []

    for para in paragraphs:
        tokens = simple_tokenize(para)
        tcount = len(tokens)
        if current_tokens + tcount <= chunk_size_tokens:
            current.append(para)
            current_tokens += tcount
        else:
            if current:
                chunks.append("\n\n".join(current))
            # start new chunk; if paragraph itself larger than chunk_size, split by sentences
            if tcount > chunk_size_tokens:
                # split paragraph into sentence-like pieces
                sentences = re.split(r'(?<=[.!?])\s+', para)
                s_current = []
                s_tokens = 0
                for s in sentences:
                    stoks = simple_tokenize(s)
                    if s_tokens + len(stoks) <= chunk_size_tokens:
                        s_current.append(s)
                        s_tokens += len(stoks)
                    else:
                        chunks.append(" ".join(s_current))
                        # start overlapping window from last overlap_tokens words
                        s_current = []
                        s_tokens = 0
                        s_current.append(s)
                        s_tokens += len(stoks)
                if s_current:
                    chunks.append(" ".join(s_current))
                current = []
                current_tokens = 0
            else:
                current = [para]
                current_tokens = tcount

    if current:
        chunks.append("\n\n".join(current))

    # apply overlap by merging neighbor chunks
    final_chunks = []
    for i, c in enumerate(chunks):
        if i == 0:
            final_chunks.append(c)
            continue
        # compute overlap by taking last overlap_tokens words from previous
        prev = final_chunks[-1]
        prev_tokens = simple_tokenize(prev)
        overlap = prev_tokens[max(0, len(prev_tokens) - overlap_tokens):]
        if overlap:
            merged = " ".join(overlap) + "\n\n" + c
        else:
            merged = c
        final_chunks.append(merged)

    # assign ids
    out = []
    for idx, c in enumerate(final_chunks, start=1):
        out.append({"chunk_id": f"c{idx}", "text": c})

    return out
