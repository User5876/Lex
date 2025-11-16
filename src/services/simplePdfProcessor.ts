/**
 * Simple PDF Text Extractor
 * Uses a lightweight approach without external workers
 */

/**
 * Extract text from PDF using multiple simple parsing strategies
 * This is a fallback method when PDF.js has issues
 */
export async function extractTextFromPDFSimple(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);
    
    // Check if it's actually a PDF
    const header = String.fromCharCode(...Array.from(uint8Array.slice(0, 5)));
    if (!header.includes('%PDF')) {
      throw new Error('Not a valid PDF file');
    }
    
    // Convert to string (using TextDecoder for better encoding support)
    let pdfText = '';
    try {
      // Try UTF-8 first
      pdfText = new TextDecoder('utf-8').decode(uint8Array);
    } catch {
      // Fallback to character-by-character conversion
      for (let i = 0; i < uint8Array.length; i++) {
        pdfText += String.fromCharCode(uint8Array[i]);
      }
    }
    
    let extractedText = '';
    
    // Strategy 1: Extract text between BT...ET markers (most common)
    const textBlocks = pdfText.match(/BT\s*(.*?)\s*ET/gs);
    if (textBlocks && textBlocks.length > 0) {
      for (const block of textBlocks) {
        // Extract text within parentheses
        const textInParens = block.match(/\(([^)]+)\)/g);
        if (textInParens) {
          for (const text of textInParens) {
            const cleaned = text
              .replace(/[()]/g, '')
              .replace(/\\n/g, '\n')
              .replace(/\\r/g, '')
              .replace(/\\t/g, ' ')
              .replace(/\\([()\\])/g, '$1');
            
            if (cleaned.trim()) {
              extractedText += cleaned + ' ';
            }
          }
        }
        
        // Also try brackets
        const textInBrackets = block.match(/\[([^\]]+)\]/g);
        if (textInBrackets) {
          for (const text of textInBrackets) {
            const cleaned = text
              .replace(/[\[\]]/g, '')
              .replace(/\\n/g, '\n')
              .replace(/\\r/g, '')
              .replace(/\\t/g, ' ');
            
            if (cleaned.trim()) {
              extractedText += cleaned + ' ';
            }
          }
        }
      }
    }
    
    // Strategy 2: Try to find /Contents streams
    if (extractedText.trim().length < 100) {
      const streamMatches = pdfText.match(/stream\s*(.*?)\s*endstream/gs);
      if (streamMatches) {
        for (const stream of streamMatches) {
          const textInStream = stream.match(/\(([^)]+)\)/g);
          if (textInStream) {
            for (const text of textInStream) {
              const cleaned = text.replace(/[()]/g, '').trim();
              if (cleaned && cleaned.length > 2) {
                extractedText += cleaned + ' ';
              }
            }
          }
        }
      }
    }
    
    // Strategy 3: Look for plain text strings (less reliable but works sometimes)
    if (extractedText.trim().length < 100) {
      const plainTextMatches = pdfText.match(/\([A-Za-z\s]{10,}\)/g);
      if (plainTextMatches) {
        for (const match of plainTextMatches) {
          const text = match.replace(/[()]/g, '').trim();
          if (text.length > 10) {
            extractedText += text + ' ';
          }
        }
      }
    }
    
    extractedText = extractedText.trim();
    
    // Validate we have meaningful text
    if (!extractedText || extractedText.length < 20) {
      throw new Error('Insufficient text content found in PDF (extracted: ' + extractedText.length + ' chars)');
    }
    
    // Clean up the extracted text
    extractedText = extractedText
      .replace(/\s+/g, ' ')  // Normalize whitespace
      .replace(/\n\s+/g, '\n')  // Clean up line breaks
      .trim();
    
    console.log(`Simple parser extracted ${extractedText.length} characters from PDF`);
    return extractedText;
    
  } catch (error) {
    console.error('Simple PDF extraction error:', error);
    throw new Error('Failed to extract text using simple PDF parser');
  }
}

/**
 * Try multiple PDF extraction methods
 */
export async function extractTextFromPDFWithFallback(file: File): Promise<string> {
  // Try simple extraction first (faster, no dependencies)
  try {
    return await extractTextFromPDFSimple(file);
  } catch (error) {
    console.log('Simple extraction failed, trying PDF.js...');
    throw error; // Let main processor handle it
  }
}
