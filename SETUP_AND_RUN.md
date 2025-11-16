# Complete Setup & Run Guide

This document covers the entire setup process for running the AI Legal backend and frontend together.

## System Requirements

- **Python 3.10+** (Windows, Linux, WSL, macOS)
- **Node.js 18+** (for frontend)
- **Ollama** with Mistral model
- **4GB+ RAM** (recommended for embeddings)
- **5GB+ disk space** (for documents and vector stores)

## Part 1: Ollama Setup (Required First)

### Step 1.1: Install Ollama

1. Visit [ollama.ai](https://ollama.ai)
2. Download and install for your OS
3. Open a terminal/PowerShell and verify:
   ```bash
   ollama --version
   ```

### Step 1.2: Pull Mistral Model

```bash
ollama pull mistral
```

This downloads the Mistral model (~4GB). On first run, this takes 5-10 minutes.

### Step 1.3: Run Ollama

Keep this running in a **separate terminal** (don't close it):

```bash
ollama run mistral
```

You should see output like:

```
>>> Ollama is running. Type 'exit' to quit.
```

**Don't close this terminal!** The backend will try to connect to Ollama on port 11434.

---

## Part 2: Backend Setup

### Step 2.1: Open PowerShell/Terminal

Navigate to the repo root:

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
```

### Step 2.2: Create Virtual Environment

```powershell
# Create venv inside server/
python -m venv server\.venv

# Activate it
.\server\.venv\Scripts\Activate.ps1
```

You should see `(.venv)` in your prompt.

### Step 2.3: Install Dependencies

```powershell
cd server
pip install --upgrade pip
pip install -r requirements.txt
```

Expected output: Successfully installed 20+ packages

**If you see errors**:

- `Failed building wheel for annoy` - This is OK on Windows. Skip it.
- `ModuleNotFoundError` - Means pip didn't work. Try `pip install --upgrade pip` again.

### Step 2.4: Start Backend Server

Go back to repo root:

```powershell
cd ..
```

Run the server:

```powershell
.\run_server.ps1
```

**Or manually** (if script fails):

```powershell
uvicorn server.main:app --reload --host 0.0.0.0 --port 8000
```

You should see:

```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

**Don't close this terminal!** Keep the backend running.

### Step 2.5: Test Backend

Open a **new terminal** and test:

```powershell
curl http://localhost:8000/api/health
```

Expected response:

```json
{ "status": "ok" }
```

---

## Part 3: Frontend Setup

### Step 3.1: Open Another PowerShell/Terminal

Navigate to repo root:

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
```

### Step 3.2: Install Node Dependencies

```powershell
npm install
```

This installs React, Vite, TypeScript, and other frontend libraries.

### Step 3.3: Start Frontend Dev Server

```powershell
npm run dev
```

You should see:

```
VITE v... ready in 234 ms

➜  Local:   http://localhost:5173/
```

**Don't close this terminal!** Keep the frontend running.

---

## Part 4: Full System Check

You should now have **3 terminals running**:

1. **Ollama terminal**: Shows `>>>` prompt (Ollama running)
2. **Backend terminal**: Shows `INFO: Application startup complete` (FastAPI running on port 8000)
3. **Frontend terminal**: Shows `http://localhost:5173/` (Vite running on port 5173)

Open your browser and go to: **http://localhost:5173**

You should see the AI Legal interface.

---

## Testing the Full System

### Test 1: Upload a Document

1. In the web interface, find the **"Bulk Analysis"** or **"Dashboard"** section
2. Click **"Upload Document"**
3. Create a test file or use an existing PDF/TXT
4. Upload it

Expected: You see the document appear in the list and chunks get created.

### Test 2: Ask a Question

1. Select the uploaded document
2. Go to **"Chat Assistant"** or **"Q&A"** section
3. Ask a question like: "What are the main obligations?"
4. Click **"Send"**

Expected: The backend retrieves chunks and generates an answer with citations like `[ref:c1]`.

### Test 3: Check Storage

After uploading, inspect the storage folder:

```powershell
# On Windows PowerShell
Get-ChildItem 'c:\Users\Earch\Desktop\ai legal\server\storage\documents' -Recurse
```

You should see:

```
{doc_id}/
  ├── original/filename.pdf
  ├── text/extracted.txt
  ├── chunks/chunks.json
  ├── chunks/faiss.index (or .npy on Windows)
  └── summary/ai_summary.txt
```

---

## Stopping Everything

To stop the servers:

1. **Ollama terminal**: Press `Ctrl+C`
2. **Backend terminal**: Press `Ctrl+C`
3. **Frontend terminal**: Press `Ctrl+C`

---

## Troubleshooting

### Backend won't start: "Cannot connect to Ollama"

**Problem**: Backend throws error like `Failed to connect to localhost:11434`

**Solution**:

1. Make sure Ollama terminal shows `>>>`
2. Try running `ollama run mistral` again
3. Check that port 11434 is not blocked by firewall
4. Try `curl http://localhost:11434/api/health` in a new terminal

### Frontend can't reach backend

**Problem**: Upload/chat gives error about 8000 connection

**Solution**:

1. Ensure backend terminal shows `Application startup complete`
2. Test backend: `curl http://localhost:8000/api/health`
3. Check firewall allows port 8000
4. If using different port, edit `src/services/api.ts` line ~12:
   ```typescript
   const apiConfig = {
     baseUrl: "http://localhost:YOUR_PORT",
   };
   ```

### Document upload is very slow

**Problem**: Uploading even small documents takes minutes

**Solution**:

1. This is normal for first upload (embeddings take time)
2. Check Ollama is responsive: `curl http://localhost:11434/api/health`
3. Check CPU usage (embeddings are CPU-intensive)
4. For faster embeddings on production, use Linux/WSL + FAISS

### FAISS errors on Windows

**Problem**: Backend throws FAISS index errors

**Solution**: Completely normal. Backend automatically uses NumPy fallback. No action needed.

If you want FAISS:

1. Install Windows Subsystem for Linux (WSL2)
2. Run the backend inside WSL2
3. Install `faiss-cpu` in the venv

### Cannot activate virtual environment

**Problem**: `. venv\Scripts\Activate.ps1` doesn't work

**Solution**: Try this instead:

```powershell
# Full path approach
& "server\.venv\Scripts\Activate.ps1"

# Or use cmd.exe
cmd
server\.venv\Scripts\activate.bat
```

### Port 5173 or 8000 already in use

**Problem**: "Address already in use"

**Solution**:

```powershell
# Find what's using the port (Windows)
netstat -ano | findstr :5173
# Kill it (replace with actual PID)
taskkill /PID 1234 /F

# Or just use a different port
uvicorn server.main:app --port 8001
npm run dev -- --port 5174
```

---

## Advanced Configuration

### Change Backend Port

Edit `run_server.ps1`:

```powershell
uvicorn server.main:app --reload --host 0.0.0.0 --port 8001
```

And update `src/services/api.ts`:

```typescript
baseUrl: "http://localhost:8001";
```

### Change Ollama Model

Edit `server/services/ollama_client.py`:

```python
def generate(prompt: str, model: str = "neural-chat") -> str:
    # Changed from "mistral" to "neural-chat"
```

Available models: mistral, neural-chat, dolphin-mixtral, etc.

### Increase Document Size Limit

Edit `server/main.py`:

```python
from fastapi import FastAPI
app = FastAPI(max_body_size=1000000000)  # 1GB
```

### Enable HTTPS for Frontend

Set env var before `npm run dev`:

```powershell
$env:VITE_API_HTTPS = "true"
npm run dev
```

---

## Performance Optimization

### For Windows Users

The system works on Windows but is slower:

- Document embedding: 2-3 minutes per 100 pages
- RAG queries: ~1 sec retrieval, ~10 sec generation

To improve:

- Install WSL2 + Ubuntu
- Run backend inside WSL2
- Install `faiss-cpu` there

### For Linux/WSL Users

1. Install FAISS for better performance:

   ```bash
   pip install faiss-cpu
   ```

2. Use more chunks for better retrieval:
   Edit `server/routers/rag.py`, change `top_k=5` to `top_k=10`

3. Use a larger model:
   ```bash
   ollama pull neural-chat  # Better for Q&A
   # Then update ollama_client.py
   ```

---

## Production Deployment

For running in production:

### Backend

```bash
# Use production ASGI server
pip install gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker server.main:app --bind 0.0.0.0:8000
```

### Frontend

```bash
# Build for production
npm run build
# Outputs to dist/ folder
# Serve with: npx http-server dist/ -p 5173
```

---

## Next Steps

1. ✅ Ollama is running
2. ✅ Backend is running (port 8000)
3. ✅ Frontend is running (port 5173)
4. ⏭️ Upload test documents
5. ⏭️ Test RAG pipeline
6. ⏭️ Explore other features (BulkAnalysis, Settings, etc.)

---

## Support & Debug Logs

### Enable Verbose Logging

Backend:

```powershell
uvicorn server.main:app --log-level debug --reload
```

Frontend:

```powershell
npm run dev
# Check browser console (F12) for client-side errors
```

### Check Backend Logs

The terminal running the backend shows:

- Request logs
- Processing errors
- Ollama connection status
- Document upload progress

### Check Ollama Logs

The Ollama terminal shows:

- Generation progress
- Embedding requests
- Connection errors

---

## Common Commands Reference

```powershell
# Start Ollama (in terminal 1)
ollama run mistral

# Start backend (in terminal 2, from repo root)
.\run_server.ps1

# Start frontend (in terminal 3, from repo root)
npm run dev

# Test backend health
curl http://localhost:8000/api/health

# Test frontend
# Open http://localhost:5173 in browser

# List documents
curl http://localhost:8000/api/documents

# Upload document
curl -F "file=@document.pdf" http://localhost:8000/api/documents/upload

# Ask question
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"YOUR_DOC_ID","question":"Your question?"}'
```

---

Good luck! 🚀
