# Ollama PDF Analysis - Complete Setup Guide

## 🎯 What You Get

**Upload similar PDF files and analyze them locally using Ollama** without any API costs:

- ✅ **Free Analysis** - No OpenAI API costs ($0/document)
- ✅ **Private** - All processing happens locally on your machine
- ✅ **Fast** - 30-60 seconds per document
- ✅ **Smart** - Generates summaries, extracts risks, identifies clauses
- ✅ **RAG Ready** - Integrates with existing Q&A system

## 📋 Prerequisites

- **Windows 10+** / **macOS 12+** / **Linux** (Ubuntu 20.04+)
- **4GB RAM minimum** (8GB+ recommended)
- **10GB disk space** (for model download)
- **Internet connection** (for model download)

## 🚀 Complete Setup (5 Steps)

### Step 1: Download and Install Ollama (3 minutes)

**Windows:**

1. Go to https://ollama.ai
2. Click "Download for Windows"
3. Run the installer
4. Follow the prompts
5. Ollama starts automatically (check system tray)

**macOS:**

```bash
# Using Homebrew
brew install ollama

# Or download from ollama.ai
```

**Linux (Ubuntu):**

```bash
curl https://ollama.ai/install.sh | sh
ollama serve  # Start in background or use your process manager
```

### Step 2: Download a Model (5 minutes)

Open PowerShell/Terminal and run:

```bash
# Download Llama 2 (recommended for legal analysis)
ollama pull llama2

# Or try Mistral (faster)
ollama pull mistral

# Or Neural Chat (balanced)
ollama pull neural-chat
```

**What's downloading:**

- `llama2` - 4GB, good for legal documents
- `mistral` - 5GB, faster inference
- `neural-chat` - 4GB, optimized conversation

This takes 2-5 minutes depending on internet speed.

### Step 3: Install Backend Dependencies (2 minutes)

```bash
# Navigate to project
cd "c:\Users\Earch\Desktop\ai legal"

# Install Python dependencies
cd server
pip install -r requirements.txt

# Note: First time may take longer (~5 minutes)
# It downloads Python packages including PyTorch
```

**If you get errors:**

```bash
# Upgrade pip first
python -m pip install --upgrade pip

# Then retry
pip install -r requirements.txt
```

### Step 4: Start the Backend Server (30 seconds)

```bash
# From project root
cd "c:\Users\Earch\Desktop\ai legal"

# Start backend
python -m uvicorn server.main:app --reload --port 8000
```

**You should see:**

```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
```

Keep this terminal window open.

### Step 5: Verify Everything Works (2 minutes)

Open a **new** PowerShell/Terminal window:

```bash
# Check Ollama
curl http://localhost:11434/api/tags

# Response should include your model, e.g.:
# {"models":[{"name":"llama2:latest",...}]}

# Check Backend
curl http://localhost:8000/api/health

# Response should be:
# {"status":"ok"}
```

**All green? Great! You're ready to use Ollama PDF analysis.**

## 💻 Using Ollama PDF Analysis

### Through the Dashboard

1. **Open Dashboard**: http://localhost:5173
2. **Click "Upload PDF"**
3. **Select a PDF file**
4. **Watch it analyze** (30-60 seconds)
5. **View results** with summary, risks, clauses

### Through Python Script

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

# Get results
if response.status_code == 200:
    analysis = response.json()
    print(json.dumps(analysis, indent=2))
else:
    print(f"Error: {response.status_code}")
    print(response.json())
```

### Through TypeScript

```typescript
import { ollamaPdfService } from "@/services/ollamaPdfService";

// Check if Ollama is ready
const status = await ollamaPdfService.checkOllamaStatus();
if (!status.available) {
  alert("Start Ollama first!");
  return;
}

// Upload PDF
const fileInput = document.getElementById("pdf-input") as HTMLInputElement;
const file = fileInput.files[0];

try {
  const analysis = await ollamaPdfService.analyzePDF(file, (event) => {
    const progress = (event.loaded / event.total) * 100;
    console.log(`Progress: ${progress.toFixed(0)}%`);
  });

  // Display results
  console.log("Summary:", analysis.analysis.summary);
  console.log("Key Info:", analysis.analysis.key_information);
  console.log("Risks:", analysis.analysis.risk_analysis);
} catch (error) {
  console.error("Analysis failed:", error);
}
```

## 📊 What Gets Analyzed

### 1. Document Structure

- Word count, line count, paragraphs
- Average lengths and density

### 2. Summary (Key Highlights)

- Main purpose of document
- Key parties involved
- Important obligations
- Critical deadlines
- Main risks

### 3. Key Information

- Document type (Contract, Agreement, etc.)
- Parties/stakeholders
- Effective and termination dates
- Key obligations
- Payment terms
- Governing law
- Identified risks
- Monetary values

### 4. Risk Analysis

- Overall risk score (1-10)
- Critical risks (🔴)
- Moderate risks (🟡)
- Low risks (🟢)
- Mitigation suggestions

### 5. Clause Identification

- Liability clauses
- Termination clauses
- Confidentiality clauses
- Payment clauses
- Indemnification clauses
- Limitation clauses
- Other clauses

## 🔍 Verify Installation

Run the verification script:

```bash
python check_ollama_setup.py
```

This checks:

- ✅ Python version
- ✅ Required packages
- ✅ Ollama service
- ✅ Backend server
- ✅ Storage
- ✅ Disk space

## 🛠️ API Endpoints

### Upload and Analyze PDF

```bash
POST http://localhost:8000/api/ollama-pdf/analyze-pdf-ollama

# With file upload:
curl -X POST http://localhost:8000/api/ollama-pdf/analyze-pdf-ollama \
  -F "file=@contract.pdf"

# Response:
{
  "doc_id": "1704067200000-abcdef123456",
  "file_name": "contract.pdf",
  "status": "success",
  "analysis": {
    "structure": {...},
    "summary": "This service agreement between...",
    "key_information": {...},
    "risk_analysis": {...},
    "clauses": {...}
  },
  "extraction_method": "hybrid",
  "chunks_created": 12,
  "processing_time": "42.5s"
}
```

### Check Ollama Status

```bash
GET http://localhost:8000/api/ollama-pdf/ollama-status

# Response:
{
  "status": "available",
  "available": true,
  "message": "Ollama is running and ready for PDF analysis"
}
```

### Get Analysis Results

```bash
GET http://localhost:8000/api/ollama-pdf/pdf-analysis/{doc_id}

# Response:
{
  "doc_id": "1704067200000-abcdef123456",
  "status": "success",
  "analysis": {...}
}
```

### Re-analyze PDF

```bash
POST http://localhost:8000/api/ollama-pdf/reanalyze-pdf-ollama/{doc_id}

# Response:
{
  "doc_id": "1704067200000-abcdef123456",
  "status": "success",
  "message": "Document re-analyzed with Ollama",
  "analysis": {...}
}
```

## ⚠️ Troubleshooting

### Problem: "Ollama is not running"

**Solution:**

```bash
# Check if Ollama is actually running
curl http://localhost:11434/api/tags

# If error, restart Ollama:
# Windows: Click Ollama in system tray > Start
# macOS: Open Applications > Ollama
# Linux: ollama serve

# Then try again
```

### Problem: "Model not found"

**Solution:**

```bash
# List models
ollama list

# If empty, pull a model
ollama pull llama2

# Wait for download to complete
```

### Problem: "Out of memory" error

**Solution:**

```bash
# For Windows - set max memory
set OLLAMA_NUM_GPU=0  # Use CPU only
ollama serve

# Or reduce context size in:
# server/services/pdf_ollama_processor.py
# Change: truncated_text = text[:4000]  # Reduce from 8000
```

### Problem: Very slow analysis

**Solution:**

1. Smaller models are faster: `neural-chat` or `mistral`
2. First run is slow (model loads into RAM)
3. Subsequent runs are ~20-40 seconds
4. Large PDFs (>20 pages) take longer

```bash
# Switch to faster model
ollama pull neural-chat

# Update server/services/ollama_client.py
DEFAULT_MODEL = "neural-chat"  # Change from "llama2"
```

### Problem: "Cannot extract PDF text"

**Solution:**

1. Make sure PDF is not corrupted
2. Try converting PDF to DOCX first
3. Use sample documents to test
4. Check if PDF is scanned/image-based (needs OCR)

## 📁 Files Added/Modified

**New Files:**

- `server/services/pdf_ollama_processor.py` - PDF analysis engine
- `server/routers/ollama_pdf.py` - API endpoints
- `src/services/ollamaPdfService.ts` - Frontend service
- `OLLAMA_PDF_INTEGRATION.md` - Detailed documentation
- `OLLAMA_QUICK_START.md` - Quick reference
- `check_ollama_setup.py` - Verification script

**Modified Files:**

- `server/main.py` - Added Ollama PDF router
- `server/requirements.txt` - Added Ollama dependency
- `server/routers/__init__.py` - Exported new router

## 🔄 How It Works

```
You Upload PDF
    ↓
Frontend sends to Backend
    ↓
Backend extracts PDF text (digital or OCR)
    ↓
Text sent to Ollama on port 11434
    ↓
Ollama (llama2/mistral) analyzes locally
    ↓
Results: summary, risks, clauses, key info
    ↓
Chunks created for RAG system
    ↓
FAISS index built
    ↓
Results returned to you
    ↓
Now you can:
  - View analysis
  - Ask questions with Q&A
  - Export results
  - Compare documents
```

## 📈 Performance

| Task                        | Time           |
| --------------------------- | -------------- |
| Model download (first time) | 2-5 min        |
| Backend startup             | 2-5 sec        |
| PDF upload                  | <1 sec         |
| Text extraction (digital)   | 1-3 sec        |
| Text extraction (OCR)       | 5-30 sec       |
| Ollama analysis             | 20-60 sec      |
| **Total (first time)**      | **~1 min**     |
| **Total (subsequent)**      | **~30-60 sec** |

## 💰 Cost Comparison

| Service    | Cost/Doc | Setup  | Speed  | Privacy  |
| ---------- | -------- | ------ | ------ | -------- |
| **Ollama** | $0       | 10 min | 30-60s | ✅ Local |
| **OpenAI** | $0.0003  | 2 min  | 15-30s | ❌ Cloud |
| **Claude** | $0.0008  | 2 min  | 20-40s | ❌ Cloud |

## 🎓 Learning Resources

- Ollama Docs: https://github.com/ollama/ollama
- Llama 2: https://ai.meta.com/llama/
- Local LLMs: https://www.datacamp.com/blog/local-llms

## ✅ Verification Checklist

Before using:

- [ ] Ollama installed and running
- [ ] Model downloaded (`ollama list` shows at least one)
- [ ] Backend server started (`http://localhost:8000/api/health` works)
- [ ] Python packages installed (no import errors)
- [ ] 10GB+ free disk space
- [ ] At least 4GB RAM available

## 🚀 Next Steps

1. **Follow the 5-step setup above**
2. **Run `python check_ollama_setup.py`**
3. **Start analyzing PDFs!**

---

**Questions?** Check:

1. `OLLAMA_PDF_INTEGRATION.md` - Detailed guide
2. `OLLAMA_QUICK_START.md` - Quick reference
3. Run `python check_ollama_setup.py` - Diagnostics

**Ready to go?** Upload a PDF now! 🎉
