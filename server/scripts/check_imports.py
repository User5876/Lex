import importlib, traceback, sys
mods=['server.services.storage','server.services.ollama_client','server.services.faiss_store','server.services.chunker','server.services.ocr']
for m in mods:
    try:
        importlib.import_module(m)
        print(m+': OK')
    except BaseException as e:
        print('--- FAILED IMPORT:',m)
        traceback.print_exc()
        print('Exception repr:', repr(e))
        sys.exit(1)
print('All imports OK')
