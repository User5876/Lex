# 🚀 START HERE - Backend Startup Guide

## ⚠️ CRITICAL: Check if Ollama is Running

The backend won't fully start if Ollama isn't running. You'll see:

```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

But it will **hang** if Ollama isn't accessible.

### Check Ollama Status

```powershell
.\check_ollama.ps1
```

**If you see** `❌ Ollama is NOT RUNNING`:

```bash
# Open a new terminal/PowerShell and run:
ollama run mistral
```

Wait for the prompt `>>>` to appear, then it's ready.

---

## 📋 Prerequisites Checklist

Before starting the backend, ensure:

- [ ] **Ollama installed** - Download from https://ollama.ai
- [ ] **Ollama running** - See above
- [ ] **Python 3.10+** - Check: `python --version`
- [ ] **Virtual environment created** - In `server/.venv`
- [ ] **Dependencies installed** - Run: `pip install -r requirements.txt`
- [ ] **Node.js 16+** - For frontend (check: `node --version`)

---

## 🎯 3-Step Startup (Proper Order)

### Step 1️⃣: Start Ollama (Terminal 1)

```bash
ollama run mistral
```

Wait for: `>>>`

### Step 2️⃣: Start Backend (Terminal 2)

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
.\run_server.ps1
```

**Wait for:**

```
INFO:     Application startup complete
```

**NOT just:**

```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Step 3️⃣: Start Frontend (Terminal 3)

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
npm run dev
```

**Wait for:**

```
Local:   http://localhost:5173
```

Then **open browser**: http://localhost:5173

---

## ✅ Verify Everything Works

### Test Backend Health

```powershell
curl http://localhost:8000/api/health
```

Should return:

```json
{ "status": "ok" }
```

### Test Frontend Loads

Open http://localhost:5173 - should see the app UI

### Test Document Upload

1. Open the app
2. Upload a PDF or text file
3. Wait for processing to complete
4. Ask a question about the document

---

## 🔧 If Backend Still Hangs

### Option 1: Verbose Output

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
python -m uvicorn server.main:app --host 0.0.0.0 --port 8000 --log-level debug
```

This will show exactly what's happening.

### Option 2: Test Minimal Server

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
python -m uvicorn server.minimal_main:app --host 0.0.0.0 --port 8000
```

This should start instantly. If it does, the issue is in the routers.

### Option 3: Reinstall Dependencies

```powershell
cd 'c:\Users\Earch\Desktop\ai legal\server'
pip install --upgrade -r ../requirements.txt
```

### Option 4: Check Python Import

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
python server/debug_startup.py
```

This will tell you exactly which import is slow/hanging.

---

## 📊 System Architecture

```
┌─────────────────────────────────────────────┐
│         Browser (http://5173)               │
│         React Frontend                       │
└────────────────┬────────────────────────────┘
                 │ (HTTP calls)
                 ▼
┌─────────────────────────────────────────────┐
│     FastAPI Backend (http://8000)           │
│  ├─ /api/documents (upload, list, delete)   │
│  ├─ /api/rag (question answering)           │
│  ├─ /api/files (download)                   │
│  └─ /api/settings (config)                  │
└────────────────┬────────────────────────────┘
                 │ (REST calls)
                 ▼
┌─────────────────────────────────────────────┐
│    Ollama (http://11434)                    │
│    ├─ mistral (LLM)                         │
│    ├─ embed (vector embeddings)             │
│    └─ generate (text generation)            │
└─────────────────────────────────────────────┘
```

---

## 📁 Project Files

```
ai legal/
├── server/                      # Backend
│   ├── main.py                 # FastAPI app
│   ├── requirements.txt         # Python dependencies
│   ├── routers/                # API endpoints
│   │   ├── documents.py        # Upload, list, delete
│   │   ├── rag.py              # Q&A
│   │   └── files.py            # Download
│   └── services/               # Business logic
│       ├── ollama_client.py    # LLM integration
│       ├── chunker.py          # Text chunking
│       ├── faiss_store.py      # Vector DB
│       └── storage.py          # File storage
├── src/                        # Frontend
│   ├── services/api.ts         # API client
│   └── components/             # React components
├── run_server.ps1              # Start backend
├── check_ollama.ps1            # Check Ollama status
├── debug_startup.py            # Debug imports
└── START_HERE.md               # This file
```

---

## 🎓 Common Issues

### Issue: "ModuleNotFoundError: No module named 'server'"

**Solution:** Run from repo root with: `python -m uvicorn server.main:app`

### Issue: "Connection refused on localhost:11434"

**Solution:** Start Ollama first: `ollama run mistral`

### Issue: "Address already in use :8000"

**Solution:** Kill the process: `Get-Process -Id (Get-NetTCPConnection -LocalPort 8000).OwningProcess | Stop-Process`

### Issue: "numpy initialization takes forever"

**Solution:** Restart Python: `pip install numpy==1.24.3 --force-reinstall`

---

## 🆘 Stuck?

Run the debug script:

```powershell
python server/debug_startup.py
```

It will tell you exactly which step is slow or hanging.

---

## ✨ Once It's Running

1. **Upload documents** - PDF or text files
2. **Ask questions** - About the uploaded documents
3. **View citations** - See which chunks answered your question
4. **Manage settings** - Change theme, language, etc.

Everything should work end-to-end! 🎉

---

## 📞 Quick Reference

| Task            | Command                                 |
| --------------- | --------------------------------------- |
| Start Ollama    | `ollama run mistral`                    |
| Start Backend   | `.\run_server.ps1`                      |
| Start Frontend  | `npm run dev`                           |
| Check Ollama    | `.\check_ollama.ps1`                    |
| Debug Imports   | `python server/debug_startup.py`        |
| Test Health     | `curl http://localhost:8000/api/health` |
| Install Deps    | `pip install -r requirements.txt`       |
| Update Frontend | `npm install`                           |

---

**Everything is set up. Just start the services and enjoy! 🚀**
