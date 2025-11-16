"""
PDF Analysis with Ollama - Local LLM Processing
Processes PDF documents using Ollama for cost-free, private analysis
"""

import io
import os
import json
from pathlib import Path
from typing import Optional, List, Dict, Any
import logging

logger = logging.getLogger(__name__)


class OllamaPDFProcessor:
    """
    Process PDFs with Ollama for document analysis.
    Handles text extraction, analysis, and structured output.
    """
    
    def __init__(self, ollama_client=None, model: str = "llama2"):
        """
        Initialize Ollama PDF processor.
        
        Args:
            ollama_client: OllamaClient instance
            model: Model name to use (default: llama2)
        """
        self.ollama_client = ollama_client
        self.model = model
    
    def extract_pdf_text_digital(self, pdf_bytes: bytes) -> str:
        """
        Extract text from PDF using digital method (no OCR).
        
        Args:
            pdf_bytes: PDF file content as bytes
            
        Returns:
            Extracted text string
        """
        try:
            from PyPDF2 import PdfReader
            reader = PdfReader(io.BytesIO(pdf_bytes))
            pages = [p.extract_text() or "" for p in reader.pages]
            text = "\n\n".join(pages)
            return text
        except Exception as e:
            logger.warning(f"Digital PDF extraction failed: {e}")
            return ""
    
    def extract_pdf_text_ocr(self, pdf_bytes: bytes) -> str:
        """
        Extract text from PDF using OCR method.
        
        Args:
            pdf_bytes: PDF file content as bytes
            
        Returns:
            Extracted text string
        """
        try:
            from pdf2image import convert_from_bytes
            import pytesseract
            
            # Convert PDF to images
            images = convert_from_bytes(pdf_bytes)
            
            # Extract text from each image
            text_pages = []
            for image in images:
                text = pytesseract.image_to_string(image)
                if text.strip():
                    text_pages.append(text)
            
            return "\n\n".join(text_pages)
        except Exception as e:
            logger.warning(f"OCR extraction failed: {e}")
            return ""
    
    def extract_pdf_text_hybrid(self, pdf_bytes: bytes) -> str:
        """
        Extract text from PDF using hybrid approach.
        Tries digital extraction first, falls back to OCR if needed.
        
        Args:
            pdf_bytes: PDF file content as bytes
            
        Returns:
            Extracted text string
        """
        # Try digital extraction first (faster, no OCR needed)
        text = self.extract_pdf_text_digital(pdf_bytes)
        
        # If digital extraction failed or too little text, try OCR
        if not text or len(text.split()) < 50:
            logger.info("Digital extraction insufficient, trying OCR...")
            ocr_text = self.extract_pdf_text_ocr(pdf_bytes)
            if ocr_text and len(ocr_text.split()) > len(text.split()):
                text = ocr_text
        
        return text
    
    def analyze_document_structure(self, text: str) -> Dict[str, Any]:
        """
        Analyze document structure and metadata.
        
        Args:
            text: Extracted document text
            
        Returns:
            Dictionary with structure analysis
        """
        lines = text.split('\n')
        paragraphs = [p.strip() for p in text.split('\n\n') if p.strip()]
        
        return {
            "word_count": len(text.split()),
            "line_count": len(lines),
            "paragraph_count": len(paragraphs),
            "character_count": len(text),
            "avg_line_length": sum(len(l) for l in lines) / max(len(lines), 1),
            "avg_paragraph_length": sum(len(p.split()) for p in paragraphs) / max(len(paragraphs), 1),
        }
    
    def generate_summary_with_ollama(self, text: str, max_length: int = 300) -> str:
        """
        Generate summary using Ollama.
        
        Args:
            text: Document text to summarize
            max_length: Maximum length of summary
            
        Returns:
            Summary text
        """
        if not self.ollama_client:
            return "Ollama client not configured"
        
        # Truncate text to first 4000 characters for efficiency
        truncated_text = text[:4000]
        
        prompt = f"""Summarize this legal document in {max_length} words or less.
Focus on:
- Main purpose of the document
- Key parties involved
- Important obligations
- Critical deadlines
- Main risks

Document:
{truncated_text}

Summary:"""
        
        try:
            summary = self.ollama_client.generate(prompt, model=self.model)
            return summary or "Summary generation failed"
        except Exception as e:
            logger.error(f"Summary generation error: {e}")
            return f"Error generating summary: {str(e)}"
    
    def extract_key_information(self, text: str) -> Dict[str, Any]:
        """
        Extract key information from document using Ollama.
        
        Args:
            text: Document text
            
        Returns:
            Dictionary with extracted information
        """
        if not self.ollama_client:
            return {"error": "Ollama client not configured"}
        
        truncated_text = text[:4000]
        
        prompt = f"""Extract key information from this legal document in JSON format:
{{
    "document_type": "type of document (e.g., contract, agreement, etc.)",
    "parties": ["list of parties/stakeholders"],
    "effective_date": "start date if mentioned",
    "termination_date": "end date if mentioned",
    "key_obligations": ["main obligations"],
    "payment_terms": "payment details if applicable",
    "governing_law": "jurisdiction or governing law",
    "risks": ["identified risks"],
    "monetary_values": ["amounts mentioned"]
}}

Document:
{truncated_text}

Provide ONLY valid JSON:"""
        
        try:
            response = self.ollama_client.generate(prompt, model=self.model)
            # Parse JSON response
            try:
                # Try to extract JSON from response
                import re
                json_match = re.search(r'\{.*\}', response, re.DOTALL)
                if json_match:
                    return json.loads(json_match.group())
            except:
                pass
            
            return {
                "raw_extraction": response,
                "parse_error": "Could not parse structured JSON"
            }
        except Exception as e:
            logger.error(f"Key extraction error: {e}")
            return {"error": str(e)}
    
    def perform_risk_analysis(self, text: str) -> Dict[str, Any]:
        """
        Perform risk analysis on document using Ollama.
        
        Args:
            text: Document text
            
        Returns:
            Risk analysis results
        """
        if not self.ollama_client:
            return {"error": "Ollama client not configured"}
        
        truncated_text = text[:4000]
        
        prompt = f"""Analyze risks in this legal document. Provide a JSON response:
{{
    "overall_risk_score": "1-10 (1=low, 10=high)",
    "critical_risks": ["high priority concerns"],
    "moderate_risks": ["medium priority concerns"],
    "low_risks": ["low priority concerns"],
    "mitigation_suggestions": ["recommendations"],
    "compliance_notes": "any compliance issues"
}}

Document:
{truncated_text}

Provide ONLY valid JSON:"""
        
        try:
            response = self.ollama_client.generate(prompt, model=self.model)
            # Try to parse JSON
            try:
                import re
                json_match = re.search(r'\{.*\}', response, re.DOTALL)
                if json_match:
                    return json.loads(json_match.group())
            except:
                pass
            
            return {
                "raw_analysis": response,
                "parse_error": "Could not parse structured JSON"
            }
        except Exception as e:
            logger.error(f"Risk analysis error: {e}")
            return {"error": str(e)}
    
    def identify_clauses(self, text: str) -> Dict[str, List[str]]:
        """
        Identify important clauses in document using Ollama.
        
        Args:
            text: Document text
            
        Returns:
            Dictionary of clause types and examples
        """
        if not self.ollama_client:
            return {"error": ["Ollama client not configured"]}
        
        truncated_text = text[:4000]
        
        prompt = f"""Identify legal clauses in this document. List them by type:

Document:
{truncated_text}

Provide a JSON list:
{{
    "liability_clauses": ["clause text snippets"],
    "termination_clauses": ["clause text snippets"],
    "confidentiality_clauses": ["clause text snippets"],
    "payment_clauses": ["clause text snippets"],
    "indemnification_clauses": ["clause text snippets"],
    "limitation_clauses": ["clause text snippets"],
    "other_clauses": ["clause text snippets"]
}}

Provide ONLY valid JSON:"""
        
        try:
            response = self.ollama_client.generate(prompt, model=self.model)
            try:
                import re
                json_match = re.search(r'\{.*\}', response, re.DOTALL)
                if json_match:
                    return json.loads(json_match.group())
            except:
                pass
            
            return {
                "raw_response": response,
                "parse_error": "Could not parse clause list"
            }
        except Exception as e:
            logger.error(f"Clause identification error: {e}")
            return {"error": [str(e)]}
    
    def perform_full_analysis(self, text: str) -> Dict[str, Any]:
        """
        Perform comprehensive analysis of document.
        
        Args:
            text: Document text
            
        Returns:
            Complete analysis results
        """
        logger.info(f"Starting comprehensive PDF analysis ({len(text)} chars)")
        
        return {
            "structure": self.analyze_document_structure(text),
            "summary": self.generate_summary_with_ollama(text),
            "key_information": self.extract_key_information(text),
            "risk_analysis": self.perform_risk_analysis(text),
            "clauses": self.identify_clauses(text),
        }
