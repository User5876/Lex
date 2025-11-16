import importlib, sys, traceback
sys.path.insert(0, r'c:\Users\Earch\Desktop\ai legal')
modules = ['server','server.main','server.routers.documents','server.routers.files','server.routers.rag','server.services.storage','server.services.faiss_store','server.services.ollama_client','server.services.chunker','server.services.ocr']
for m in modules:
    print('IMPORTING', m)
    try:
        importlib.import_module(m)
        print('OK', m)
    except Exception:
        traceback.print_exc()
        print('FAILED', m)
        break
