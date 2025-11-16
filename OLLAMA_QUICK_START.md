# Quick Start Ollama PDF Integration

## Step 1: Install Ollama

1. Download from https://ollama.ai
2. Run the installer
3. Ollama will start automatically (look for icon in system tray)

## Step 2: Pull a Model

Open PowerShell and run:

```powershell
# Download Llama 2 model (recommended)
ollama pull llama2

# Takes ~5 minutes, downloads ~4GB
# You'll see: "pulling...  100%"
```

## Step 3: Install Python Dependencies

```powershell
cd "c:\Users\Earch\Desktop\ai legal\server"
pip install -r requirements.txt
```

## Step 4: Start Backend Server

```powershell
# From project root
cd "c:\Users\Earch\Desktop\ai legal"
python -m uvicorn server.main:app --reload --port 8000
```

You should see:

```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
```

## Step 5: Verify Everything Works

Open a new PowerShell window:

```powershell
# Check Ollama
curl http://localhost:11434/api/tags

# Check Backend
curl http://localhost:8000/api/health

# Response should show: {"status":"ok"}
```

## Step 6: Start Frontend

```powershell
# From project root in another PowerShell window
npm run dev
```

Visit http://localhost:5173 and upload a PDF!

---

## What Happens When You Upload a PDF:

1. **Frontend** → Sends PDF to backend
2. **Backend** → Extracts text from PDF
3. **Ollama** → Analyzes document locally
   - Generates summary
   - Extracts key information
   - Analyzes risks
   - Identifies clauses
4. **Results** → Returned to frontend
5. **RAG** → Document indexed for Q&A

**Cost**: $0.00 (everything runs locally!)

---

## Troubleshooting

### Ollama not starting?

```powershell
# Restart Ollama service
taskkill /IM ollama.exe /F
Start-Process "C:\Program Files\Ollama\ollama.exe"
```

### Model not downloading?

```powershell
# Check available space
Get-PSDrive | Where-Object {$_.Name -eq 'C'}

# Must have at least 10GB free
# Pull model again
ollama pull llama2
```

### Backend won't connect?

```powershell
# Check if port 8000 is in use
netstat -ano | findstr :8000

# If in use, kill the process:
taskkill /PID <PID> /F
```

### Analysis is slow?

- First run downloads model (~5 min)
- Large PDFs take longer
- Try smaller model: `ollama pull neural-chat`

---

## Files Changed

✅ Added `server/services/pdf_ollama_processor.py` - PDF analyzer
✅ Added `server/routers/ollama_pdf.py` - API endpoints
✅ Updated `server/main.py` - Registered new routes
✅ Updated `server/requirements.txt` - Added Ollama dependency
✅ Added `src/services/ollamaPdfService.ts` - Frontend service

## New API Endpoints

- `POST /api/ollama-pdf/analyze-pdf-ollama` - Upload and analyze PDF
- `GET /api/ollama-pdf/ollama-status` - Check Ollama availability
- `GET /api/ollama-pdf/pdf-analysis/{doc_id}` - Get analysis results
- `POST /api/ollama-pdf/reanalyze-pdf-ollama/{doc_id}` - Re-analyze document

---

Ready? Start following the steps above! 🚀
