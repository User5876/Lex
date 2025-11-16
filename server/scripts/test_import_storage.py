import traceback
try:
    import server.services.storage as s
    print('storage OK')
except Exception:
    traceback.print_exc()
except BaseException as e:
    print('BaseException:', e)
