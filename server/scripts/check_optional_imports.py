import traceback
try:
    import pytesseract
    print('pytesseract OK')
except Exception as e:
    print('pytesseract ERROR', e)
try:
    from PIL import Image
    print('Pillow OK')
except Exception as e:
    print('Pillow ERROR', e)
try:
    from pdf2image import convert_from_bytes
    print('pdf2image OK')
except Exception as e:
    print('pdf2image ERROR', e)
try:
    import numpy as np
    print('numpy OK')
except Exception as e:
    print('numpy ERROR', e)
