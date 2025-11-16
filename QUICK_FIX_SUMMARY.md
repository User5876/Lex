# Quick Fix Summary - Backend & Frontend Integration

## What Was Fixed

### 1. ✅ Frontend Export Error

**Error**: `The requested module '/src/services/api.ts' does not provide an export named 'getAPIConfig'`

**Fixed by**: Updated `src/services/api.ts` to export all needed functions:

- `getAPIConfig()` - Get current API config
- `setAPIConfig()` - Update API config
- `documentAPI` - Document operations
- `ragAPI` - Question-answering
- `filesAPI` - File downloads
- `settingsAPI` - Settings management
- `callAPI` - Call agent support

### 2. ✅ Backend Module Import Error

**Error**: `ModuleNotFoundError: No module named 'server'`

**Fixed by**:

- Changed imports in `server/main.py` to use absolute paths
- Created run scripts (`run_server.ps1` and `run_server.sh`)
- Must run `uvicorn` from **repo root**, not from inside `server/`

### 3. ✅ Missing Backend Endpoints

**Error**: Components trying to call endpoints that didn't exist

**Fixed by**:

- Added `/api/settings` GET/POST endpoints in `server/main.py`
- Added `callAPI` functions to frontend (fallback to mock when unavailable)
- Ensured all routers properly exported

### 4. ✅ Windows Dependency Issues

**Error**: `Failed building wheel for annoy`

**Fixed by**:

- Removed `annoy` from `requirements.txt`
- Updated `faiss_store.py` to use NumPy fallback on Windows
- Documented optional FAISS installation

## How to Run Now

### Terminal 1: Ollama (Keep Running)

```bash
ollama run mistral
```

### Terminal 2: Backend (Keep Running)

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
.\run_server.ps1
```

Expected output:

```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

### Terminal 3: Frontend (Keep Running)

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
npm run dev
```

Expected output:

```
VITE ready in 234 ms
Local: http://localhost:5173/
```

## What's Ready Now

- ✅ Backend FastAPI server at `http://localhost:8000`
- ✅ Frontend React app at `http://localhost:5173`
- ✅ Document upload/processing pipeline
- ✅ RAG question-answering with citations
- ✅ Settings configuration
- ✅ File storage at `server/storage/documents/<doc_id>/`

## Next: Test It

### 1. Open browser: http://localhost:5173

### 2. Upload a test document

Create a simple text file:

```
This is a legal contract.
Parties: Company A and Company B
Payment: $10,000 due on December 31, 2024
Obligations: Company A must deliver goods by January 15, 2025
```

### 3. Ask a question

"What is the payment amount and when is it due?"

### 4. Expected response

```
[ref:c1] Payment is $10,000 due on December 31, 2024.
```

## File Changes Summary

### Backend Files Created/Updated

- `server/main.py` - Fixed imports, added settings endpoints
- `server/requirements.txt` - Removed annoy, relaxed numpy pins
- `server/routers/rag.py` - Removed bad faiss import
- `server/services/faiss_store.py` - Already had NumPy fallback
- `run_server.ps1` - Script to run from repo root
- `run_server.sh` - Linux/WSL script
- `server/README.md` - Updated with correct run instructions

### Frontend Files Updated

- `src/services/api.ts` - Complete rewrite with all exports:
  - `getAPIConfig()` + `setAPIConfig()`
  - `documentAPI` with full methods
  - `ragAPI` for Q&A
  - `settingsAPI` for configuration
  - `callAPI` for agent calls (with fallbacks)

## Verification Checklist

Before using the app, verify:

- [ ] Ollama terminal shows `>>>`
- [ ] Backend terminal shows `Application startup complete`
- [ ] Frontend terminal shows `http://localhost:5173/`
- [ ] `curl http://localhost:8000/api/health` returns `{"status":"ok"}`
- [ ] Browser loads `http://localhost:5173` without errors
- [ ] Browser console (F12) shows no red errors

## If Something Goes Wrong

### Backend won't start

```
Try: cd 'c:\Users\Earch\Desktop\ai legal' (repo root, not server/)
Then: .\run_server.ps1
```

### Frontend errors in console

```
Check: Are you running from repo root?
Check: Is backend running on port 8000?
Fix: Open F12, look for errors about localhost:8000
```

### Ollama not responding

```
Solution: Keep the Ollama terminal open (the one showing >>>)
Don't close it while testing the app
```

### Upload fails

```
Check: Ollama is running (`ollama run mistral`)
Check: Backend is running (uvicorn output)
Check: File is less than 100MB to start
```

## Architecture

```
Your Browser
     ↓
http://localhost:5173 (Frontend - React/Vite)
     ↓ (calls)
http://localhost:8000 (Backend - FastAPI)
     ↓ (calls)
http://localhost:11434 (Ollama - LLM service)
     ↓ (stores)
server/storage/documents/ (File storage)
```

## What Each Terminal Does

| Terminal | Runs                 | Listens    | Do NOT Close |
| -------- | -------------------- | ---------- | ------------ |
| 1        | `ollama run mistral` | port 11434 | YES          |
| 2        | Backend server       | port 8000  | YES          |
| 3        | Frontend dev server  | port 5173  | YES          |

## Production Notes

For running in production (outside development):

1. Build frontend: `npm run build` (creates `dist/` folder)
2. Serve frontend from a static server
3. Run backend with gunicorn: `gunicorn -w 4 ... server.main:app`
4. Run Ollama as a service
5. Use a reverse proxy (nginx) to route traffic

---

**You're ready to go!** Start all three terminals and open http://localhost:5173

Need help? Check the error message in the terminal output - most issues are connection problems (Ollama/backend not running) or port conflicts.
