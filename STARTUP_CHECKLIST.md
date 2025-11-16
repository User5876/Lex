# 📋 Complete Startup Checklist

## ✅ System Setup (One-Time)

- [ ] **Python 3.10+** installed

  ```powershell
  python --version
  ```

- [ ] **Node.js 16+** installed

  ```powershell
  node --version
  ```

- [ ] **Ollama 0.1+** installed from https://ollama.ai

  ```bash
  ollama --version
  ```

- [ ] **Virtual environment created**

  ```powershell
  cd 'c:\Users\Earch\Desktop\ai legal\server'
  python -m venv .venv
  ```

- [ ] **Python dependencies installed**

  ```powershell
  cd 'c:\Users\Earch\Desktop\ai legal'
  python -m pip install --upgrade pip
  pip install -r requirements.txt
  ```

- [ ] **Node dependencies installed**
  ```powershell
  cd 'c:\Users\Earch\Desktop\ai legal'
  npm install
  ```

---

## 🚀 Each Time You Start (3 Terminals)

### Terminal 1: Ollama (Language Model Server)

- [ ] Run: `ollama run mistral`
- [ ] Wait for: `>>>`
- [ ] Keep running in background
- [ ] Don't close this terminal

### Terminal 2: Backend (API Server)

- [ ] Run: `cd 'c:\Users\Earch\Desktop\ai legal' ; .\run_server.ps1`
- [ ] Wait for: `INFO: Application startup complete`
- [ ] Verify: `curl http://localhost:8000/api/health` returns `{"status":"ok"}`
- [ ] Keep running in background
- [ ] Don't close this terminal

### Terminal 3: Frontend (Web Server)

- [ ] Run: `cd 'c:\Users\Earch\Desktop\ai legal' ; npm run dev`
- [ ] Wait for: `Local: http://localhost:5173`
- [ ] Open browser to that URL
- [ ] Keep running in background
- [ ] Don't close this terminal

### Browser

- [ ] Open: http://localhost:5173
- [ ] Wait for page to load
- [ ] Verify you see the app UI

---

## ✅ Verification Tests

### Test 1: Health Checks

```powershell
# Test backend health
curl http://localhost:8000/api/health
# Expected: {"status":"ok"}

# Test Ollama health
curl http://localhost:11434/api/health
# Expected: (depends on version)
```

### Test 2: Backend Tests

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
python test_backend.py
# Expected: "Results: 3/3 tests passed"
```

### Test 3: Frontend Loads

- Open http://localhost:5173
- Should see the legal document analyzer UI
- No console errors in browser DevTools

### Test 4: Upload a Document

1. Go to http://localhost:5173
2. Click "Upload Document" (or similar button)
3. Choose a PDF or text file
4. Wait for processing (may take 30-60 seconds first time)
5. Verify upload succeeds

### Test 5: Ask a Question

1. After upload completes, go to Chat
2. Type a question about the document
3. Wait for answer (may take 30-60 seconds)
4. Verify answer appears with citations

---

## 🔧 If Something Goes Wrong

### Backend won't start

1. Check virtual environment: `Test-Path 'c:\Users\Earch\Desktop\ai legal\server\.venv'`
2. Check Ollama: `.\check_ollama.ps1`
3. Debug imports: `python server/debug_startup.py`
4. Check for port conflict: `Get-NetTCPConnection -LocalPort 8000 | Select-Object OwningProcess`

### Backend starts but hangs

1. Verify Ollama is running: `ollama run mistral`
2. Check network: `Test-Connection localhost -Port 11434`
3. Try minimal server: `python -m uvicorn server.minimal_main:app --host 0.0.0.0 --port 8000`

### Frontend won't load

1. Check Node process: `npm run dev` should be running
2. Check port 5173: `Get-NetTCPConnection -LocalPort 5173`
3. Hard refresh browser: `Ctrl+Shift+R`
4. Check console: `F12` → Console tab for errors

### Upload fails

1. Check backend is running: `curl http://localhost:8000/api/health`
2. Check storage directory exists: `Test-Path 'c:\Users\Earch\Desktop\ai legal\server\storage'`
3. Check file permissions: Try uploading a small text file
4. Check backend logs for errors

### Q&A doesn't work

1. Check Ollama is running: `ollama run mistral` should show `>>>`
2. Check document was uploaded: Frontend should show it in the list
3. Check embeddings were created: `Test-Path 'c:\Users\Earch\Desktop\ai legal\server\storage\documents'`
4. Try asking a simple question: "What is this document about?"

---

## 🎯 Success Criteria

You know everything is working when:

✅ All 3 terminals are running without errors
✅ http://localhost:8000/api/health returns `{"status":"ok"}`
✅ http://localhost:5173 loads the web app
✅ You can upload a document
✅ Backend log shows: `[INFO] Processing document xxx`
✅ Frontend shows the document in the list
✅ You can ask a question and get an answer
✅ The answer includes citations like `[ref:c1]`
✅ No red errors in browser console
✅ No red errors in backend terminal

---

## 📝 Notes

- **First-time slowness is normal** - The first embedding generation can take 30-60 seconds while the model loads
- **Ollama must stay running** - Close the Ollama window and everything stops working
- **Backend must stay running** - Close it and frontend can't communicate
- **Frontend auto-reloads** - Save changes and browser automatically updates
- **Backend auto-reloads** - Save Python files and server automatically restarts

---

## 💾 Troubleshooting Commands

| Task                      | Command                                                   |
| ------------------------- | --------------------------------------------------------- |
| Kill all python processes | `Stop-Process -Name python -Force`                        |
| Kill Ollama               | `Stop-Process -Name ollama -Force`                        |
| Kill Node                 | `Stop-Process -Name node -Force`                          |
| Clear old uploads         | `Remove-Item -Path 'server\storage\documents\*' -Recurse` |
| Reset frontend cache      | `npm cache clean --force`                                 |
| Reinstall dependencies    | `pip install --upgrade -r requirements.txt`               |
| Check all processes       | `Get-Process python, ollama, node`                        |
| View backend logs         | Just watch the terminal                                   |
| View frontend logs        | Open browser → F12 → Console tab                          |

---

## 🆘 Still Stuck?

1. Read: **START_HERE.md** - Comprehensive guide
2. Check: **BACKEND_STARTUP_FIXED.md** - Detailed explanation
3. Debug: **python server/debug_startup.py** - Import diagnostics
4. Test: **python test_backend.py** - Endpoint testing
5. Verify: **.\check_ollama.ps1** - Ollama status

---

**Everything is set up. Follow these steps and it will work! 🚀**
