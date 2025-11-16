import sys, builtins
orig_import = builtins.__import__
def my_import(name, globals=None, locals=None, fromlist=(), level=0):
    try:
        print("IMPORTING:", name)
    except Exception:
        pass
    return orig_import(name, globals, locals, fromlist, level)
builtins.__import__ = my_import
sys.path.insert(0, r'c:\Users\Earch\Desktop\ai legal')
import server.main
print('DONE')
