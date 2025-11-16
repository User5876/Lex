from server.services.faiss_store import FaissStore

fs = FaissStore('tmp.index', dim=3)

cases = [
    [0.1, 0.2, 0.3],
    [[0.1, 0.2, 0.3]],
    [[[0.1],[0.2],[0.3]]],
    [None, '0.5', 0.5],
    0.7,
    [],
]

for c in cases:
    try:
        out = fs._normalize_vector(c)
        print('IN:', c, '=>', out)
    except Exception as e:
        print('ERROR for', c, e)
