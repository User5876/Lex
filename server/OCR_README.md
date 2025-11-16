OCR service setup and troubleshooting

This project includes an OCR service used to extract text from image-based PDFs and scanned documents.

Requirements

- Tesseract OCR (native binary)
- Poppler (for converting PDF pages to images)
- Python packages: pytesseract, pdf2image, Pillow

Windows (recommended)

1. Install Tesseract:

   - Download the installer from: https://github.com/tesseract-ocr/tesseract
   - Default install path is usually `C:\Program Files\Tesseract-OCR\tesseract.exe`
   - Add the Tesseract install folder to your PATH or set the `TESSERACT_CMD` environment variable to the full path to `tesseract.exe`.

2. Install Poppler:
   - Download a Windows Poppler build (e.g., from https://blog.alivate.com.au/poppler-windows/ or official releases)
   - Extract and note the `bin` folder path (e.g., `C:\Program Files\poppler-xx\Library\bin`)
   - Add the `bin` folder to your PATH or set the `POPPLER_PATH` environment variable to that path.

macOS / Linux

- On macOS using Homebrew:
  brew install tesseract
  brew install poppler

- On Ubuntu/Debian:
  sudo apt update
  sudo apt install tesseract-ocr poppler-utils

Python dependencies
From the `server` folder run:

```powershell
python -m pip install -r requirements.txt
```

Environment variables

- TESSERACT_CMD: Optional. Full path to the `tesseract` executable if not on PATH.
- POPPLER_PATH: Optional. Full path to the Poppler `bin` directory if not on PATH.

Behavior

- The OCR service will try digital text extraction (PyPDF2) first for PDFs and fall back to OCR if digital extraction fails or returns little text.
- If Poppler or Tesseract are missing, the OCR fallback will be skipped and the server will proceed with available extracted text.

Troubleshooting

- If OCR fails for scanned PDFs, verify:
  - `tesseract --version` runs and returns a version
  - `pdftoppm --version` runs (Poppler installed)
  - The Python packages `pytesseract`, `pdf2image`, `Pillow` are installed in your environment
- If using Windows, confirm `TESSERACT_CMD` and `POPPLER_PATH` env vars point to the correct locations.
