"""OCR (Optical Character Recognition) Service
Provides simple digital + OCR extraction helpers.

This module keeps imports lightweight at module import time and only imports
heavy optional dependencies when their functionality is used.
"""

import os
from pathlib import Path
from typing import Optional, Dict, List
import logging
import shutil

logger = logging.getLogger(__name__)

# Optional dependencies
try:
    import pytesseract
    from PIL import Image
    OCR_AVAILABLE = True
except Exception:
    pytesseract = None
    Image = None
    OCR_AVAILABLE = False

try:
    from pdf2image import convert_from_bytes
    PDF_TO_IMAGE_AVAILABLE = True
except Exception:
    convert_from_bytes = None
    PDF_TO_IMAGE_AVAILABLE = False


class OCRService:
    def __init__(self, language: str = "eng"):
        self.language = language
        self.available = OCR_AVAILABLE and PDF_TO_IMAGE_AVAILABLE

        # Detect external binaries (tesseract, poppler) lazily
        self._tesseract_cmd = os.environ.get("TESSERACT_CMD")
        self._poppler_path = os.environ.get("POPPLER_PATH")

        # prefer to auto-detect common install locations
        if OCR_AVAILABLE:
            try:
                if not self._tesseract_cmd:
                    common_windows = [
                        r"C:\Program Files\Tesseract-OCR\tesseract.exe",
                        r"C:\Program Files (x86)\Tesseract-OCR\tesseract.exe",
                    ]
                    for p in common_windows:
                        if Path(p).exists():
                            self._tesseract_cmd = p
                            break
                if self._tesseract_cmd:
                    pytesseract.pytesseract.tesseract_cmd = self._tesseract_cmd
                    logger.info(f"Using tesseract at: {self._tesseract_cmd}")
            except Exception:
                pass

        if PDF_TO_IMAGE_AVAILABLE:
            try:
                if not self._poppler_path:
                    common = [
                        r"C:\Program Files\poppler-22.11.0\Library\bin",
                        r"C:\Program Files\poppler\Library\bin",
                        r"C:\Program Files\poppler\bin",
                    ]
                    for p in common:
                        if Path(p).exists():
                            self._poppler_path = p
                            break
                if self._poppler_path:
                    logger.info(f"Using poppler path: {self._poppler_path}")
            except Exception:
                pass

    def extract_text_from_image(self, image_path: str) -> Optional[str]:
        if not OCR_AVAILABLE:
            return None
        try:
            img = Image.open(image_path)
            return pytesseract.image_to_string(img, lang=self.language)
        except Exception as e:
            logger.error(f"OCR image extraction failed: {e}")
            return None

    def extract_text_from_pdf_with_ocr(self, pdf_bytes: bytes) -> Optional[str]:
        if not (OCR_AVAILABLE and PDF_TO_IMAGE_AVAILABLE):
            return None
        try:
            images = convert_from_bytes(pdf_bytes, dpi=200, poppler_path=self._poppler_path)
            pages = []
            for img in images:
                try:
                    text = pytesseract.image_to_string(img, lang=self.language)
                    pages.append(text or "")
                except Exception:
                    pages.append("")
            return "\n\n".join(pages)
        except Exception as e:
            logger.error(f"PDF OCR failed: {e}")
            return None

    def extract_text_from_pdf_hybrid(self, pdf_bytes: bytes) -> Optional[str]:
        # Try digital extraction first
        text = None
        try:
            from PyPDF2 import PdfReader
            from io import BytesIO
            reader = PdfReader(BytesIO(pdf_bytes))
            pages = [p.extract_text() or "" for p in reader.pages]
            text = "\n\n".join(pages)
        except Exception:
            text = None

        if text and len(text.strip()) >= 100:
            return text

        # fallback to OCR if text is short or empty
        ocr_text = self.extract_text_from_pdf_with_ocr(pdf_bytes)
        return ocr_text or (text or "")

    def get_ocr_confidence(self, image_path: str) -> Optional[Dict]:
        if not OCR_AVAILABLE:
            return None
        try:
            img = Image.open(image_path)
            data = pytesseract.image_to_data(img, lang=self.language, output_type="dict")
            confidences = [int(c) for c in data.get('conf', []) if c and c.isdigit() and int(c) > 0]
            if not confidences:
                return {"avg_confidence": 0, "max_confidence": 0, "min_confidence": 0}
            return {
                "avg_confidence": sum(confidences) / len(confidences),
                "max_confidence": max(confidences),
                "min_confidence": min(confidences),
                "word_count": len(confidences),
            }
        except Exception as e:
            logger.error(f"Error computing OCR confidence: {e}")
            return None


# Singleton helper
_ocr_service: Optional[OCRService] = None


def get_ocr_service(language: str = "eng") -> OCRService:
    global _ocr_service
    if _ocr_service is None:
        _ocr_service = OCRService(language=language)
    return _ocr_service
