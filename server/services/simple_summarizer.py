"""A tiny pure-Python extractive summarizer used as a reliable fallback.

This module intentionally avoids heavy dependencies so it can run in
constrained environments. It produces an extractive summary by scoring
sentences with simple word-frequency heuristics and returning the top
scoring sentences in their original order.
"""
import re
from typing import List


_SENTENCE_SPLIT_RE = re.compile(r'(?<=[.!?])\s+')
_WORD_RE = re.compile(r"\w+", re.UNICODE)

# A small set of English stopwords — enough for decent results.
_STOPWORDS = {
    'the', 'and', 'is', 'in', 'it', 'of', 'to', 'a', 'an', 'for', 'on', 'that',
    'this', 'with', 'as', 'are', 'was', 'be', 'by', 'or', 'from', 'at', 'which',
}


def _tokenize_words(text: str) -> List[str]:
    return [w.lower() for w in _WORD_RE.findall(text)]


def summarize(text: str, max_sentences: int = 5) -> str:
    """Return an extractive summary of `text` containing up to
    `max_sentences` sentences.

    The algorithm:
    - Split text into sentences (simple regex).
    - Build word frequency map (ignoring short words and stopwords).
    - Score each sentence as the sum of its word frequencies.
    - Pick the top-scoring sentences up to `max_sentences` and preserve original order.
    """
    if not text:
        return ""

    sentences = [s.strip() for s in _SENTENCE_SPLIT_RE.split(text) if s.strip()]
    if not sentences:
        return text.strip()[:1000]

    # If already short, return first paragraph
    if len(sentences) <= max_sentences:
        return "\n\n".join(sentences)

    words = _tokenize_words(text)
    freqs = {}
    for w in words:
        if len(w) <= 2 or w in _STOPWORDS:
            continue
        freqs[w] = freqs.get(w, 0) + 1

    # Score sentences
    scores = []
    for i, s in enumerate(sentences):
        s_words = _tokenize_words(s)
        score = 0
        for w in s_words:
            score += freqs.get(w, 0)
        scores.append((i, score))

    # Select top sentences by score
    scores.sort(key=lambda x: -x[1])
    top_idxs = set(idx for idx, _ in scores[:max_sentences])

    # Preserve original order for readability
    selected = [sentences[i] for i in range(len(sentences)) if i in top_idxs]

    return "\n\n".join(selected)
