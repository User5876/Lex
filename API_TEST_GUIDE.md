# API Testing Guide - Complete Examples

This guide shows how to test the backend API directly using curl commands.

## Prerequisites

- Backend running: `http://localhost:8000`
- Ollama running: `ollama run mistral`
- PowerShell or bash terminal

## 1. Health Check

Test that the backend is running:

```powershell
curl http://localhost:8000/api/health
```

Expected response:

```json
{ "status": "ok" }
```

## 2. Upload a Document

### Create test document

```powershell
# Create a simple test file
@"
EMPLOYMENT CONTRACT

This is an employment contract between:
- Company: Tech Corp Inc.
- Employee: John Smith
- Start Date: January 1, 2024
- Salary: $100,000 per year
- Benefits: Health insurance, 401k matching
- Termination: Either party can terminate with 30 days notice
- Non-compete: Employee agrees not to work for competitors for 6 months
- Confidentiality: Employee must keep company information confidential
"@ | Set-Content contract.txt
```

### Upload it

```powershell
curl -F "file=@contract.txt" http://localhost:8000/api/documents/upload
```

Expected response:

```json
{
  "doc_id": "a1b2c3d4e5f6...",
  "chunks_count": 3
}
```

**Save the doc_id!** You'll need it for next steps. For example: `a1b2c3d4e5f6`

## 3. List Documents

Get all uploaded documents:

```powershell
curl http://localhost:8000/api/documents
```

Expected response:

```json
{
  "documents": ["a1b2c3d4e5f6", "xyz789abc", ...]
}
```

## 4. Get Document Details

Get information about a specific document:

```powershell
curl http://localhost:8000/api/documents/a1b2c3d4e5f6
```

Expected response:

```json
{
  "doc_id": "a1b2c3d4e5f6",
  "chunks": [
    {
      "chunk_id": "c1",
      "text": "EMPLOYMENT CONTRACT\n\nThis is an employment contract between:..."
    },
    {
      "chunk_id": "c2",
      "text": "- Salary: $100,000 per year\n- Benefits: Health insurance..."
    },
    ...
  ],
  "summary": null
}
```

## 5. Ask a Question (RAG)

Ask the system a question about the document:

```powershell
$body = @{
    doc_id = "a1b2c3d4e5f6"
    question = "What is the salary and what benefits are included?"
} | ConvertTo-Json

curl -Method POST `
  -Uri http://localhost:8000/api/rag/answer `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

Or more simply (one line):

```powershell
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"a1b2c3d4e5f6","question":"What is the salary and benefits?"}'
```

Expected response:

```json
{
  "answer": "[ref:c2] The salary is $100,000 per year and benefits include health insurance and 401k matching.",
  "citations": [
    {
      "chunk_id": "c2",
      "source_text": "- Salary: $100,000 per year\n- Benefits: Health insurance, 401k matching"
    }
  ],
  "retrieved_chunks": [
    {
      "chunk_id": "c2",
      "text": "- Salary: $100,000 per year\n- Benefits: Health insurance, 401k matching",
      "score": 0.92
    },
    ...
  ]
}
```

### Try Different Questions

```powershell
# Question 1: Termination policy
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"a1b2c3d4e5f6","question":"How can the contract be terminated?"}'

# Question 2: Non-compete clause
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"a1b2c3d4e5f6","question":"What are the non-compete restrictions?"}'

# Question 3: Start date
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"a1b2c3d4e5f6","question":"When does employment start?"}'
```

## 6. Get Document Summary

Get the AI-generated summary (generated during upload):

```powershell
curl http://localhost:8000/api/documents/a1b2c3d4e5f6/summary
```

Expected response:

```json
{
  "summary": "Employment contract between Tech Corp Inc. and John Smith. Salary: $100,000/year with health insurance and 401k. Start: Jan 1, 2024..."
}
```

## 7. Download Stored Files

Download various files associated with a document:

### Download extracted text

```powershell
curl http://localhost:8000/api/files/a1b2c3d4e5f6/text/extracted.txt -o extracted.txt
```

### Download chunks metadata

```powershell
curl http://localhost:8000/api/files/a1b2c3d4e5f6/chunks/chunks.json -o chunks.json
```

### Download original file

```powershell
curl http://localhost:8000/api/files/a1b2c3d4e5f6/original/contract.txt -o original.txt
```

## 8. Delete Document

Remove a document and all its stored files:

```powershell
curl -X DELETE http://localhost:8000/api/documents/a1b2c3d4e5f6
```

Expected response:

```json
{ "success": true }
```

## 9. Get Settings

Get current application settings:

```powershell
curl http://localhost:8000/api/settings
```

Expected response:

```json
{
  "theme": "light",
  "language": "en",
  "summaryTone": "professional",
  "autoSummarize": true
}
```

## 10. Update Settings

Update application settings:

```powershell
curl -X POST http://localhost:8000/api/settings `
  -H "Content-Type: application/json" `
  -d '{
    "theme": "dark",
    "language": "es",
    "summaryTone": "technical",
    "autoSummarize": false
  }'
```

Expected response:

```json
{
  "success": true,
  "message": "Settings would be saved here"
}
```

## Complete Test Sequence

Run these commands in order to fully test the system:

```powershell
# 1. Check health
curl http://localhost:8000/api/health

# 2. Create and upload test document
@"
CONTRACT TERMS

Party A: Seller Inc.
Party B: Buyer Corp.
Price: $50,000
Delivery Date: March 31, 2024
Payment Terms: 50% deposit, 50% on delivery
Warranty: 1 year from delivery
Late Payment Penalty: 1% per month
"@ | Set-Content test.txt

curl -F "file=@test.txt" http://localhost:8000/api/documents/upload

# 3. Save doc_id from response above
$docId = "YOUR_DOC_ID_HERE"

# 4. List documents
curl http://localhost:8000/api/documents

# 5. Get document details
curl http://localhost:8000/api/documents/$docId

# 6. Ask questions
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d ("{""doc_id"":""" + $docId + """,""question"":""What is the total price and payment terms?""}")

# 7. Get summary
curl http://localhost:8000/api/documents/$docId/summary

# 8. Download extracted text
curl http://localhost:8000/api/files/$docId/text/extracted.txt

# 9. Get settings
curl http://localhost:8000/api/settings

# 10. Clean up
curl -X DELETE http://localhost:8000/api/documents/$docId
```

## Testing Different Document Types

### PDF Document

```powershell
# Use an existing PDF or convert test.txt to PDF
# Then upload:
curl -F "file=@document.pdf" http://localhost:8000/api/documents/upload
```

### Multiple Documents

```powershell
# Upload several documents
curl -F "file=@contract1.txt" http://localhost:8000/api/documents/upload
curl -F "file=@contract2.txt" http://localhost:8000/api/documents/upload
curl -F "file=@agreement.pdf" http://localhost:8000/api/documents/upload

# List all
curl http://localhost:8000/api/documents

# Ask question about each
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"ID_1","question":"What are the terms?"}'
```

## Testing Anti-Hallucination

The backend should refuse to make up answers:

```powershell
# Upload a document about contracts
curl -F "file=@contract.txt" http://localhost:8000/api/documents/upload

# Ask a question about something NOT in the document
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"a1b2c3d4e5f6","question":"What is the weather like?"}'
```

Expected response:

```json
{
  "answer": "The document does not contain enough information.",
  "citations": [],
  "retrieved_chunks": []
}
```

## Troubleshooting Test Failures

### "Connection refused" error

- Check backend is running: `uvicorn server.main:app --reload`
- Check port 8000 is not blocked by firewall

### "404 Document not found"

- Use correct doc_id from upload response
- Check document was fully uploaded (should see chunks_count > 0)

### "Failed to embed query"

- Check Ollama is running: `ollama run mistral`
- Check Ollama is responsive: `curl http://localhost:11434/api/health`

### Slow responses

- First upload with embeddings: 2-3 minutes normal
- Subsequent queries: <15 seconds normal
- Check CPU usage while processing
- Check disk space available

### Empty chunks

- Document might not have extractable text (corrupted PDF)
- Try uploading a simple TXT file first
- Check `server/storage/documents/{doc_id}/text/extracted.txt` exists

## Performance Benchmarks

Typical performance on Windows (local machine):

| Operation              | Time          |
| ---------------------- | ------------- |
| Health check           | <10ms         |
| List documents         | <50ms         |
| Upload small TXT (1KB) | 10-30 seconds |
| Upload PDF (100 pages) | 2-5 minutes   |
| RAG query (retrieval)  | 1-2 seconds   |
| RAG query (generation) | 10-30 seconds |
| Download files         | <100ms        |

Times vary based on:

- Document size
- Ollama model performance
- System CPU/RAM
- Vector store size

## Advanced Testing

### Test with Large Documents

```powershell
# Create a large test document
$content = (Get-Content contract.txt) * 10  # Repeat 10x
$content | Set-Content large_contract.txt

# Upload and time it
Measure-Command { curl -F "file=@large_contract.txt" http://localhost:8000/api/documents/upload }
```

### Test Error Handling

```powershell
# Empty question
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"a1b2c3d4e5f6","question":""}'

# Non-existent doc_id
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"fake_id_12345","question":"What is this?"}'

# Missing field
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"a1b2c3d4e5f6"}'
```

---

**All tests passing?** Your system is working correctly! 🎉

Proceed to use the frontend at http://localhost:5173
