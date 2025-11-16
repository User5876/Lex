/**
 * Document Processing Service
 * Extracts text content from various document formats
 */

import { extractTextFromPDFSimple } from './simplePdfProcessor';

// Extract text from PDF using simple parsing (no external dependencies)
export async function extractTextFromPDF(file: File): Promise<string> {
  try {
    console.log('Attempting simple PDF extraction...');
    
    // Use simple string-based extraction
    const text = await extractTextFromPDFSimple(file);
    
    if (!text || text.trim().length < 50) {
      throw new Error('Insufficient text content extracted from PDF');
    }
    
    console.log(`Successfully extracted ${text.length} characters from PDF`);
    return text;
    
  } catch (simpleError) {
    console.error('Simple PDF extraction failed:', simpleError);
    
    // Try PDF.js as fallback
    try {
      console.log('Trying PDF.js fallback...');
      return await extractTextFromPDFWithPdfJs(file);
    } catch (pdfjsError) {
      console.error('PDF.js extraction also failed:', pdfjsError);
      
      // Provide helpful error message
      throw new Error(
        'Unable to extract text from PDF. This may be because:\n' +
        '• The PDF is image-based (scanned document)\n' +
        '• The PDF is encrypted or password-protected\n' +
        '• The PDF has complex formatting\n\n' +
        'Solutions:\n' +
        '✓ Convert PDF to DOCX using online tools (CloudConvert, Zamzar)\n' +
        '✓ Try our sample documents to test the AI backend\n' +
        '✓ Use a text-based PDF instead of scanned images'
      );
    }
  }
}

// PDF.js extraction as fallback
async function extractTextFromPDFWithPdfJs(file: File): Promise<string> {
  try {
    // Dynamic import of PDF.js
    const pdfjs = await import('pdfjs-dist@3.11.174');
    const pdfjsLib = pdfjs.default || pdfjs;
    
    // Try to configure worker
    try {
      if (pdfjsLib.GlobalWorkerOptions) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;
      }
    } catch (workerError) {
      console.warn('Could not set worker:', workerError);
    }

    const arrayBuffer = await file.arrayBuffer();
    
    // Load PDF document
    const loadingTask = pdfjsLib.getDocument({
      data: arrayBuffer,
      useWorkerFetch: false,
      isEvalSupported: false,
    });
    
    const pdf = await loadingTask.promise;
    
    let fullText = '';
    const numPages = pdf.numPages;
    
    // Extract text from each page
    for (let i = 1; i <= numPages; i++) {
      try {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        
        const pageText = textContent.items
          .map((item: any) => {
            if ('str' in item) {
              return item.str;
            }
            return '';
          })
          .filter((text: string) => text.trim().length > 0)
          .join(' ');
        
        if (pageText.trim()) {
          fullText += `\n\n--- Page ${i} ---\n\n${pageText}`;
        }
      } catch (pageError) {
        console.error(`Error extracting page ${i}:`, pageError);
      }
    }
    
    if (!fullText.trim()) {
      throw new Error('No text content found');
    }
    
    return fullText.trim();
  } catch (error) {
    throw new Error('PDF.js extraction failed');
  }
}

// Extract text from DOCX
export async function extractTextFromDOCX(file: File): Promise<string> {
  try {
    const mammoth = await import('mammoth@1.6.0');
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    
    if (!result.value || result.value.trim().length === 0) {
      throw new Error('No text content found in DOCX file');
    }
    
    return result.value;
  } catch (error) {
    console.error('DOCX extraction error:', error);
    if (error instanceof Error) {
      throw new Error(`Failed to extract text from DOCX: ${error.message}`);
    }
    throw new Error('Failed to extract text from DOCX');
  }
}

// Extract text from plain text files
export async function extractTextFromPlainText(file: File): Promise<string> {
  return await file.text();
}

// Main document processor
export async function processDocument(file: File): Promise<{
  text: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  pageCount?: number;
  wordCount: number;
}> {
  // Validate file
  if (!file || file.size === 0) {
    throw new Error('Invalid file: File is empty');
  }

  // Check file size (max 50MB)
  const maxSize = 50 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error('File too large. Maximum size is 50MB');
  }

  const fileExtension = file.name.split('.').pop()?.toLowerCase() || '';
  let text = '';
  let extractionMethod = '';

  // Extract text based on file type
  try {
    switch (fileExtension) {
      case 'pdf':
        extractionMethod = 'PDF';
        text = await extractTextFromPDF(file);
        break;
      case 'docx':
        extractionMethod = 'DOCX';
        text = await extractTextFromDOCX(file);
        break;
      case 'doc':
        // .doc files are harder to parse, suggest conversion
        throw new Error(
          'Legacy .doc format not fully supported. Please convert to .docx format.\n' +
          'Tip: Open in Microsoft Word or Google Docs and save as .docx'
        );
      case 'txt':
      case 'text':
        extractionMethod = 'Plain Text';
        text = await extractTextFromPlainText(file);
        break;
      default:
        // Try to read as plain text as fallback
        try {
          extractionMethod = 'Plain Text (fallback)';
          text = await extractTextFromPlainText(file);
        } catch {
          throw new Error(
            `Unsupported file format: .${fileExtension}\n\n` +
            'Supported formats: PDF, DOCX, TXT\n' +
            'Please convert your file or use sample documents.'
          );
        }
    }
  } catch (error) {
    console.error(`Error processing ${extractionMethod}:`, error);
    throw error;
  }

  // Validate extracted text
  if (!text || text.trim().length === 0) {
    throw new Error('No text content could be extracted from the file');
  }

  // Minimum content check
  if (text.trim().length < 50) {
    console.warn('Document contains very little text content');
  }

  // Calculate word count
  const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;

  // Estimate page count (assuming ~250 words per page)
  const pageCount = Math.ceil(wordCount / 250);

  console.log(`Successfully processed ${file.name}: ${wordCount} words, ~${pageCount} pages`);

  return {
    text: text.trim(),
    fileName: file.name,
    fileSize: file.size,
    fileType: file.type || `application/${fileExtension}`,
    pageCount,
    wordCount
  };
}

// Document metadata extraction
export function extractMetadata(text: string) {
  // Extract dates
  const dateRegex = /\b\d{1,2}[-/]\d{1,2}[-/]\d{2,4}\b|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{4}\b/gi;
  const dates = [...new Set(text.match(dateRegex) || [])];

  // Extract emails
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
  const emails = [...new Set(text.match(emailRegex) || [])];

  // Extract dollar amounts
  const moneyRegex = /\$[\d,]+(?:\.\d{2})?/g;
  const amounts = [...new Set(text.match(moneyRegex) || [])];

  // Extract potential party names (capitalized consecutive words)
  const partyRegex = /\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,3}\b/g;
  const potentialParties = [...new Set(text.match(partyRegex) || [])].slice(0, 10);

  return {
    dates,
    emails,
    amounts,
    potentialParties
  };
}

// Chunk text for processing (when document is very large)
export function chunkText(text: string, maxChunkSize: number = 10000): string[] {
  const chunks: string[] = [];
  const sentences = text.split(/[.!?]\s+/);
  let currentChunk = '';

  for (const sentence of sentences) {
    if ((currentChunk + sentence).length > maxChunkSize && currentChunk.length > 0) {
      chunks.push(currentChunk);
      currentChunk = sentence;
    } else {
      currentChunk += (currentChunk ? '. ' : '') + sentence;
    }
  }

  if (currentChunk) {
    chunks.push(currentChunk);
  }

  return chunks;
}
