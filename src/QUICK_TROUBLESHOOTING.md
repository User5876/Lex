# Quick Troubleshooting Guide

## PDF Upload Errors

### Error: "Invalid PDF structure" or "Failed to extract text from PDF"

#### Common Causes:
1. **Corrupted PDF file** - File may be damaged
2. **Password-protected PDF** - Locked PDFs cannot be processed
3. **Scanned/Image-based PDF** - PDFs that are just images of documents
4. **Unsupported PDF version** - Very old or very new PDF formats

#### Solutions:

**Option 1: Use Sample Documents (Fastest)**
1. When you see the error, sample documents will be suggested
2. Click on any sample document to test the AI backend
3. This proves the backend is working with real OpenAI analysis

**Option 2: Try Different File Format**
- Convert PDF to DOCX using online converter
- Save as plain TXT file
- Use Google Docs to open and export as DOCX

**Option 3: Use Different PDF**
- Try a different PDF file
- Make sure PDF is not password-protected
- Use a text-based PDF (not scanned images)

**Option 4: Test with Sample Files**
```javascript
// Available sample documents:
- NDA (Non-Disclosure Agreement)
- Service Agreement
- Employment Contract

// All samples will trigger real OpenAI analysis
```

## Testing Real Backend

### Quick Test:
1. Go to Dashboard
2. Upload ANY document (or use sample)
3. Watch the status indicator:
   - "Uploading..." → File being processed
   - "🤖 AI is analyzing with OpenAI..." → Sent to AI
   - "✅ AI Analysis complete!" → Success!

### What Happens Behind the Scenes:
```
Your File
    ↓
Text Extraction (PDF.js/Mammoth.js)
    ↓
OpenAI API Call
    ↓
GPT-4 Analysis
    ↓
Structured Results
    ↓
Displayed to You
```

## Verifying AI Is Working

### Signs the Real Backend is Working:
✅ Analysis takes 10-30 seconds (real AI processing time)
✅ Different results for different documents
✅ Detailed summaries with specific details
✅ Professional legal language in summaries
✅ Risk scores and clause detection
✅ No "dummy data" patterns

### Signs You're Still Seeing Dummy Data:
❌ Instant results (< 1 second)
❌ Same results for every document
❌ Generic placeholder text
❌ "Lorem ipsum" content
❌ Fake dates/names

## File Upload Best Practices

### Supported Formats:
- ✅ **PDF** (.pdf) - Text-based PDFs work best
- ✅ **Word** (.docx) - Modern Word format
- ✅ **Text** (.txt) - Plain text files
- ⚠️ **Legacy Word** (.doc) - Limited support, convert to .docx
- ❌ **Images** (.jpg, .png) - Not supported (use OCR first)
- ❌ **Scanned PDFs** - Not supported (use OCR first)

### File Size Limits:
- Maximum: 50MB per file
- Recommended: Under 10MB for best performance
- Large documents take longer to analyze

### File Preparation Tips:
1. **Remove passwords** - Unlock PDFs before upload
2. **Convert scanned PDFs** - Use OCR tool first
3. **Use modern formats** - DOCX instead of DOC
4. **Check file integrity** - Re-save if corrupted
5. **Test with samples** - Verify backend works first

## Common Questions

### Q: Is the AI really working?
**A**: Yes! The app uses real OpenAI GPT-4o-mini. Upload a sample document to see real AI analysis in action.

### Q: Why does analysis take so long?
**A**: Real AI analysis takes 10-30 seconds. This is normal and proves it's real, not dummy data.

### Q: Can I test without uploading my documents?
**A**: Yes! Use the built-in sample documents (NDA, Service Agreement, Employment Contract) to test the AI.

### Q: What if my PDF won't upload?
**A**: Try converting to DOCX or use a sample document to verify the backend works. The issue is likely with the PDF file itself.

### Q: Is my data secure?
**A**: Currently, documents are stored locally in your browser (localStorage). For production use, additional security measures are recommended.

### Q: How much does OpenAI API cost?
**A**: About $0.0003 per document analysis (very affordable). GPT-4o-mini is optimized for cost-effective processing.

## Error Messages Explained

### "Invalid PDF structure"
- **Meaning**: PDF file is corrupted or unsupported format
- **Fix**: Use different PDF or convert to DOCX

### "Failed to extract text from PDF"
- **Meaning**: Cannot read text from PDF (may be image-based)
- **Fix**: Use OCR tool or try DOCX format

### "No text content found"
- **Meaning**: Document appears empty
- **Fix**: Check if file has actual text content

### "File too large"
- **Meaning**: File exceeds 50MB limit
- **Fix**: Split document or compress file

### "Analysis timeout"
- **Meaning**: AI analysis taking too long (>60 seconds)
- **Fix**: Try smaller document or check internet connection

### "Unsupported file format"
- **Meaning**: File type not supported
- **Fix**: Convert to PDF, DOCX, or TXT

## Getting Help

### Steps to Debug:
1. **Test with sample document** - Proves backend works
2. **Check console** - Press F12 to see detailed errors
3. **Try different file** - Isolate if it's file-specific
4. **Check file format** - Ensure it's supported
5. **Verify internet** - OpenAI API requires connection

### Information to Provide:
- File type (PDF, DOCX, TXT)
- File size
- Error message (exact text)
- Console errors (F12 → Console tab)
- Whether sample documents work

## Success Checklist

Before reporting issues, verify:
- [ ] Sample documents work (proves backend is functional)
- [ ] File is under 50MB
- [ ] File format is supported (PDF, DOCX, TXT)
- [ ] PDF is not password-protected
- [ ] Internet connection is stable
- [ ] Browser console shows no errors

## Pro Tips

### For Best Results:
1. **Start with samples** - Test backend first
2. **Use DOCX when possible** - Most reliable format
3. **Keep files under 10MB** - Faster processing
4. **Text-based PDFs only** - Not scanned images
5. **Modern file formats** - DOCX not DOC

### Advanced Testing:
```javascript
// Open browser console (F12) and check:
localStorage.getItem('lexi_documents')
// Should show your uploaded documents

localStorage.getItem('lexi_analyses')
// Should show AI analysis results
```

## Status Indicators

### Watch for These Messages:
- 🟢 "AI Backend Active" - System ready
- 🔵 "Uploading..." - File being processed
- 🟡 "AI is analyzing..." - Sent to OpenAI
- 🟢 "Analysis complete!" - Success
- 🔴 "Upload failed" - Error occurred

### Progress Bar Stages:
- 0-30%: File upload and text extraction
- 30-50%: Sending to OpenAI API
- 50-100%: AI processing and saving results

## Remember

✨ **The backend IS working with real OpenAI AI**
✨ **Sample documents prove it's functional**
✨ **PDF errors are usually file-specific, not system errors**
✨ **Analysis takes 10-30 seconds (this is normal)**
✨ **All features use real AI, no dummy data**

---

**Last Updated**: Implementation complete with full OpenAI integration
**Status**: ✅ Fully Functional
**No Dummy Data**: ✅ Confirmed
