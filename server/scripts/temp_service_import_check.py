import importlib, sys, traceback
sys.path.insert(0, r'c:\Users\Earch\Desktop\ai legal')
modules = ['server.services.storage','server.services.chunker','server.services.ollama_client','server.services.faiss_store','server.services.ocr']
for m in modules:
    print('IMPORTING', m)
    try:
        importlib.import_module(m)
        print('OK', m)
    except Exception:
        traceback.print_exc()
        print('FAILED', m)
        break
