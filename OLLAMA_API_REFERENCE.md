# Ollama PDF Analysis - API Reference

## Quick Reference

### Base URL

```
http://localhost:8000/api/ollama-pdf
```

### Authentication

```
None (local only)
```

### Content-Type

```
multipart/form-data (for file uploads)
application/json (for responses)
```

---

## Endpoints

### 1. Upload and Analyze PDF

**Endpoint:** `POST /api/ollama-pdf/analyze-pdf-ollama`

**Purpose:** Upload a PDF file and get comprehensive analysis

**Request:**

```bash
curl -X POST http://localhost:8000/api/ollama-pdf/analyze-pdf-ollama \
  -F "file=@contract.pdf"
```

**Request Headers:**

```
Content-Type: multipart/form-data
```

**Request Body:**

```
Form data:
  - file: <PDF file> (required)
```

**Response (200 OK):**

```json
{
  "doc_id": "1704067200000-abc123",
  "file_name": "contract.pdf",
  "status": "success",
  "analysis": {
    "structure": {
      "word_count": 3254,
      "line_count": 125,
      "paragraph_count": 42,
      "average_word_length": 5.2,
      "average_sentence_length": 18.3,
      "text_density": 0.85
    },
    "summary": "This is a Service Level Agreement (SLA) between Company A and Company B...",
    "key_information": {
      "document_type": "Service Level Agreement",
      "parties": ["Company A", "Company B"],
      "effective_date": "2024-01-01",
      "termination_date": "2025-01-01",
      "obligations": [
        "Maintain 99.9% uptime",
        "Provide 24/7 support",
        "Issue monthly reports"
      ],
      "payment_terms": "Net 30",
      "governing_law": "New York",
      "identified_risks": [
        "Unlimited liability exposure",
        "Weak termination clause"
      ],
      "monetary_values": ["$50,000", "$100,000"]
    },
    "risk_analysis": {
      "overall_risk_score": 7,
      "risk_breakdown": {
        "critical": [
          {
            "risk": "Unlimited liability exposure",
            "description": "Agreement does not cap liability",
            "mitigation": "Add liability cap clause"
          }
        ],
        "moderate": [
          {
            "risk": "Weak termination clause",
            "description": "30 days notice insufficient",
            "mitigation": "Increase to 60-90 days"
          }
        ],
        "low": [
          {
            "risk": "Renewal auto-continuation",
            "description": "Agreement renews automatically",
            "mitigation": "Add review period before renewal"
          }
        ]
      }
    },
    "clauses": {
      "liability": {
        "description": "Clause details...",
        "risk_level": "high",
        "recommendation": "Modify or remove"
      },
      "termination": {
        "description": "Clause details...",
        "risk_level": "medium",
        "recommendation": "Strengthen notice period"
      },
      "confidentiality": {
        "description": "Clause details...",
        "risk_level": "low",
        "recommendation": "Standard and acceptable"
      },
      "payment": {
        "description": "Clause details...",
        "risk_level": "low",
        "recommendation": "Acceptable"
      },
      "indemnification": {
        "description": "Clause details...",
        "risk_level": "medium",
        "recommendation": "Clarify scope"
      }
    }
  },
  "extraction_method": "hybrid",
  "chunks_created": 12,
  "processing_time": "42.5s"
}
```

**Response (400 Bad Request):**

```json
{
  "error": "No file uploaded",
  "detail": "Please provide a PDF file"
}
```

**Response (500 Internal Server Error):**

```json
{
  "error": "PDF analysis failed",
  "detail": "Could not extract text from PDF",
  "extraction_method": "failed"
}
```

**Python Example:**

```python
import requests
import json

# Upload PDF
with open("contract.pdf", "rb") as f:
    files = {"file": f}
    response = requests.post(
        "http://localhost:8000/api/ollama-pdf/analyze-pdf-ollama",
        files=files
    )

# Check response
if response.status_code == 200:
    analysis = response.json()

    # Access results
    print("Summary:")
    print(analysis["analysis"]["summary"])

    print("\nRisks:")
    for risk in analysis["analysis"]["risk_analysis"]["risk_breakdown"]["critical"]:
        print(f"  - {risk['risk']}: {risk['mitigation']}")
else:
    print(f"Error: {response.status_code}")
    print(response.json())
```

**TypeScript Example:**

```typescript
import { ollamaPdfService } from "@/services/ollamaPdfService";

// Upload PDF
const file = new File([fileContent], "contract.pdf", {
  type: "application/pdf",
});

try {
  const result = await ollamaPdfService.analyzePDF(file, (progressEvent) => {
    const percentCompleted = Math.round(
      (progressEvent.loaded / progressEvent.total) * 100
    );
    console.log(`Upload progress: ${percentCompleted}%`);
  });

  // Access results
  console.log("Summary:", result.analysis.summary);
  console.log("Risk Score:", result.analysis.risk_analysis.overall_risk_score);
  console.log("Clauses Found:", Object.keys(result.analysis.clauses));
} catch (error) {
  console.error("Analysis failed:", error.message);
}
```

**JavaScript Fetch Example:**

```javascript
// Create FormData
const formData = new FormData();
formData.append("file", document.getElementById("pdf-input").files[0]);

// Upload
fetch("http://localhost:8000/api/ollama-pdf/analyze-pdf-ollama", {
  method: "POST",
  body: formData,
})
  .then((response) => response.json())
  .then((data) => {
    if (data.status === "success") {
      console.log("Analysis complete!");
      console.log(data.analysis);
    } else {
      console.error("Analysis failed:", data.error);
    }
  })
  .catch((error) => console.error("Request failed:", error));
```

---

### 2. Check Ollama Status

**Endpoint:** `GET /api/ollama-pdf/ollama-status`

**Purpose:** Verify Ollama is running and ready

**Request:**

```bash
curl http://localhost:8000/api/ollama-pdf/ollama-status
```

**Response (200 OK):**

```json
{
  "status": "available",
  "available": true,
  "message": "Ollama is running and ready for PDF analysis"
}
```

**Response (503 Service Unavailable):**

```json
{
  "status": "unavailable",
  "available": false,
  "message": "Ollama service is not responding. Please start Ollama."
}
```

**Python Example:**

```python
import requests

response = requests.get("http://localhost:8000/api/ollama-pdf/ollama-status")

if response.status_code == 200:
    status = response.json()
    if status["available"]:
        print("✅ Ollama is ready!")
    else:
        print("❌ Ollama is not running")
else:
    print("❌ Backend is not responding")
```

**TypeScript Example:**

```typescript
const status = await ollamaPdfService.checkOllamaStatus();

if (status.available) {
  console.log("✅ Ready to analyze PDFs");
} else {
  console.log("❌ Please start Ollama first");
}
```

---

### 3. Get Analysis Results

**Endpoint:** `GET /api/ollama-pdf/pdf-analysis/{doc_id}`

**Purpose:** Retrieve previously analyzed document results

**Request:**

```bash
curl http://localhost:8000/api/ollama-pdf/pdf-analysis/1704067200000-abc123
```

**URL Parameters:**

```
doc_id: Document ID from upload response (required)
```

**Response (200 OK):**

```json
{
  "doc_id": "1704067200000-abc123",
  "status": "success",
  "analysis": {
    "structure": {...},
    "summary": "...",
    "key_information": {...},
    "risk_analysis": {...},
    "clauses": {...}
  }
}
```

**Response (404 Not Found):**

```json
{
  "error": "Document not found",
  "doc_id": "1704067200000-abc123"
}
```

**Python Example:**

```python
import requests

doc_id = "1704067200000-abc123"
response = requests.get(f"http://localhost:8000/api/ollama-pdf/pdf-analysis/{doc_id}")

if response.status_code == 200:
    analysis = response.json()["analysis"]
    print(f"Document: {doc_id}")
    print(f"Summary: {analysis['summary'][:100]}...")
else:
    print(f"Not found: {response.json()['error']}")
```

**TypeScript Example:**

```typescript
try {
  const analysis = await ollamaPdfService.getAnalysis("1704067200000-abc123");
  console.log("Retrieved analysis:", analysis);
} catch (error) {
  console.error("Document not found:", error);
}
```

---

### 4. Re-analyze Document

**Endpoint:** `POST /api/ollama-pdf/reanalyze-pdf-ollama/{doc_id}`

**Purpose:** Re-run analysis on previously uploaded document

**Request:**

```bash
curl -X POST http://localhost:8000/api/ollama-pdf/reanalyze-pdf-ollama/1704067200000-abc123
```

**URL Parameters:**

```
doc_id: Document ID to re-analyze (required)
```

**Response (200 OK):**

```json
{
  "doc_id": "1704067200000-abc123",
  "status": "success",
  "message": "Document re-analyzed with Ollama",
  "analysis": {
    "structure": {...},
    "summary": "...",
    "key_information": {...},
    "risk_analysis": {...},
    "clauses": {...}
  },
  "processing_time": "38.2s"
}
```

**Response (404 Not Found):**

```json
{
  "error": "Document not found",
  "doc_id": "1704067200000-abc123"
}
```

**Python Example:**

```python
import requests

# Re-analyze existing document
doc_id = "1704067200000-abc123"
response = requests.post(
    f"http://localhost:8000/api/ollama-pdf/reanalyze-pdf-ollama/{doc_id}"
)

if response.status_code == 200:
    result = response.json()
    print(f"Re-analyzed in {result['processing_time']}")
    print(f"New summary: {result['analysis']['summary'][:100]}...")
else:
    print(f"Error: {response.json()['error']}")
```

**TypeScript Example:**

```typescript
try {
  const result = await ollamaPdfService.reanalyze("1704067200000-abc123");
  console.log("Re-analysis complete:", result);
} catch (error) {
  console.error("Re-analysis failed:", error);
}
```

---

## Data Types

### AnalysisResponse

```typescript
interface AnalysisResponse {
  doc_id: string; // Unique document ID
  file_name: string; // Original filename
  status: "success" | "error"; // Analysis status
  analysis: {
    structure: DocumentStructure;
    summary: string;
    key_information: KeyInformation;
    risk_analysis: RiskAnalysis;
    clauses: Clauses;
  };
  extraction_method: "digital" | "ocr" | "hybrid" | "failed";
  chunks_created: number;
  processing_time: string; // e.g., "42.5s"
}
```

### DocumentStructure

```typescript
interface DocumentStructure {
  word_count: number;
  line_count: number;
  paragraph_count: number;
  average_word_length: number;
  average_sentence_length: number;
  text_density: number; // 0-1
}
```

### KeyInformation

```typescript
interface KeyInformation {
  document_type: string;
  parties: string[];
  effective_date: string;
  termination_date: string;
  obligations: string[];
  payment_terms: string;
  governing_law: string;
  identified_risks: string[];
  monetary_values: string[];
}
```

### RiskAnalysis

```typescript
interface RiskAnalysis {
  overall_risk_score: number; // 1-10
  risk_breakdown: {
    critical: Risk[];
    moderate: Risk[];
    low: Risk[];
  };
}

interface Risk {
  risk: string;
  description: string;
  mitigation: string;
}
```

### Clauses

```typescript
interface Clauses {
  [key: string]: ClauseDetail;
}

interface ClauseDetail {
  description: string;
  risk_level: "high" | "medium" | "low";
  recommendation: string;
}
```

---

## Error Handling

### Status Codes

| Code | Meaning             | Action                  |
| ---- | ------------------- | ----------------------- |
| 200  | Success             | Use the analysis        |
| 400  | Bad Request         | Check request format    |
| 404  | Not Found           | Check document ID       |
| 500  | Server Error        | Check Ollama is running |
| 503  | Service Unavailable | Start Ollama            |

### Common Errors

**"No file uploaded"**

```
Cause: File parameter missing in multipart form-data
Fix: Include file=@your.pdf in form data
```

**"Cannot extract PDF text"**

```
Cause: PDF is corrupted or image-based (needs OCR)
Fix: Try different PDF or enable OCR
```

**"Ollama service is not responding"**

```
Cause: Ollama not running on port 11434
Fix: Start Ollama (ollama serve)
```

**"Model not found: llama2"**

```
Cause: Model not downloaded
Fix: Run ollama pull llama2
```

**"Out of memory"**

```
Cause: Not enough RAM/VRAM
Fix: Close other apps or reduce context size
```

---

## Rate Limiting

**Current:** No rate limiting (local only)

**Performance:**

- Concurrent requests: 1 (sequential processing)
- Queue time: ~1-2 seconds between requests
- Timeout: 5 minutes per request

**Queuing behavior:**

```
Request 1 → Processing (50s) → Complete
Request 2 → Queued → Processing (50s) → Complete
Request 3 → Queued → Processing (50s) → Complete
```

---

## Batch Processing

**Recommended approach for multiple files:**

```python
import requests
import time

files = ["contract1.pdf", "contract2.pdf", "contract3.pdf"]
results = []

for file_path in files:
    # Upload and analyze
    with open(file_path, "rb") as f:
        response = requests.post(
            "http://localhost:8000/api/ollama-pdf/analyze-pdf-ollama",
            files={"file": f}
        )

    if response.status_code == 200:
        results.append(response.json())
        print(f"✅ {file_path}: Complete")
    else:
        print(f"❌ {file_path}: Failed")

    # Wait before next (optional, helps with memory)
    time.sleep(2)

# Process all results
for result in results:
    print(f"\n{result['file_name']}:")
    print(f"  Risk Score: {result['analysis']['risk_analysis']['overall_risk_score']}")
```

---

## Integration Examples

### React Component

```typescript
import { useState } from "react";
import { ollamaPdfService } from "@/services/ollamaPdfService";

export function PDFAnalyzer() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileUpload = async (file: File) => {
    setLoading(true);
    setError(null);

    try {
      const result = await ollamaPdfService.analyzePDF(file);
      setAnalysis(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept=".pdf"
        onChange={(e) => handleFileUpload(e.target.files[0])}
        disabled={loading}
      />

      {loading && <p>Analyzing...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {analysis && (
        <div>
          <h2>Analysis Results</h2>
          <p>
            <strong>Risk Score:</strong>{" "}
            {analysis.analysis.risk_analysis.overall_risk_score}/10
          </p>
          <p>
            <strong>Summary:</strong> {analysis.analysis.summary}
          </p>
        </div>
      )}
    </div>
  );
}
```

### Node.js/Express

```javascript
const express = require("express");
const fetch = require("node-fetch");
const FormData = require("form-data");
const fs = require("fs");

const app = express();

app.post("/api/analyze", async (req, res) => {
  try {
    const form = new FormData();
    form.append("file", fs.createReadStream("contract.pdf"));

    const response = await fetch(
      "http://localhost:8000/api/ollama-pdf/analyze-pdf-ollama",
      { method: "POST", body: form }
    );

    const analysis = await response.json();
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000);
```

### Python FastAPI

```python
from fastapi import FastAPI, File, UploadFile
import httpx

app = FastAPI()

@app.post("/api/analyze")
async def analyze_pdf(file: UploadFile = File(...)):
    # Forward to Ollama backend
    with open(file.filename, "wb") as buffer:
        buffer.write(await file.read())

    async with httpx.AsyncClient() as client:
        with open(file.filename, "rb") as f:
            files = {"file": f}
            response = await client.post(
                "http://localhost:8000/api/ollama-pdf/analyze-pdf-ollama",
                files=files
            )

    return response.json()
```

---

## Caching & Performance Tips

### Document Caching

Results are cached using `doc_id`. To retrieve cached results:

```python
# After first upload
doc_id = "1704067200000-abc123"

# Get cached results (instant)
response = requests.get(
    f"http://localhost:8000/api/ollama-pdf/pdf-analysis/{doc_id}"
)
analysis = response.json()  # No re-analysis!
```

### Performance Optimization

```python
# Parallel vs Sequential
# ❌ SLOW: Sequential (1 at a time)
for file in files:
    analyze(file)  # Wait for each

# ✅ BETTER: Queue-based (same, but async-aware)
import asyncio
await asyncio.gather(*[analyze(f) for f in files])

# ✅ BEST: Batch with delay
for file in files:
    analyze(file)
    time.sleep(5)  # Let system recover
```

---

## Testing Endpoints

### Using curl

```bash
# Test Ollama status
curl http://localhost:8000/api/ollama-pdf/ollama-status

# Upload PDF
curl -X POST http://localhost:8000/api/ollama-pdf/analyze-pdf-ollama \
  -F "file=@test.pdf"

# Get results (replace with real doc_id)
curl http://localhost:8000/api/ollama-pdf/pdf-analysis/1704067200000-abc123

# Re-analyze
curl -X POST http://localhost:8000/api/ollama-pdf/reanalyze-pdf-ollama/1704067200000-abc123
```

### Using Postman

1. New → Request
2. Method: POST
3. URL: `http://localhost:8000/api/ollama-pdf/analyze-pdf-ollama`
4. Body → form-data
5. Add key "file" → type "File" → select PDF
6. Send

### Using Python Requests

```python
import requests

# Test all endpoints
endpoints = [
    ("GET", "http://localhost:8000/api/ollama-pdf/ollama-status", None),
]

for method, url, data in endpoints:
    if method == "GET":
        response = requests.get(url)
    else:
        response = requests.post(url, data=data)

    print(f"{method} {url}")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}\n")
```

---

## Troubleshooting

**Q: "Connection refused on port 8000"**
A: Backend not running. Start with: `python -m uvicorn server.main:app --reload --port 8000`

**Q: "Model not found"**
A: Ollama model not downloaded. Run: `ollama pull llama2`

**Q: "Request timeout"**
A: PDF analysis too slow. Check system resources or use smaller model.

**Q: "Invalid PDF file"**
A: PDF corrupted or not a valid PDF. Try different file.

---

## Documentation Links

- Complete Guide: `OLLAMA_PDF_INTEGRATION.md`
- Quick Start: `OLLAMA_QUICK_START.md`
- Troubleshooting: `OLLAMA_TROUBLESHOOTING_FLOWCHART.md`
- Setup: `OLLAMA_SETUP_COMPLETE.md`
- Comparison: `OPENAI_VS_OLLAMA_COMPARISON.md`

---

**Last Updated:** 2024  
**API Version:** 1.0  
**Backend:** Python FastAPI  
**Frontend:** React + TypeScript
