# 🚀 Quick Start Checklist

Everything is fixed and ready to go! Follow this checklist to get the full system running.

## ✅ Pre-Run Checklist

- [ ] Python 3.10+ installed: `python --version`
- [ ] Node.js 18+ installed: `node --version`
- [ ] Ollama installed from https://ollama.ai
- [ ] 5GB+ free disk space
- [ ] 4GB+ RAM available

## ✅ Installation (One-Time)

- [ ] Pull Mistral model: `ollama pull mistral`
- [ ] Install backend dependencies: `cd server && pip install -r requirements.txt`
- [ ] Install frontend dependencies: `npm install`

## ✅ Running the System (3 Terminal Windows)

### Terminal 1: Ollama (Keep Running)

```powershell
ollama run mistral
# Shows: >>> when ready
```

- [ ] Ollama showing `>>>` prompt
- [ ] Not showing any errors

### Terminal 2: Backend (Keep Running)

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
.\run_server.ps1
# Or manually: uvicorn server.main:app --reload --host 0.0.0.0 --port 8000
```

- [ ] Backend shows `Application startup complete`
- [ ] No errors in console
- [ ] Listen on `http://0.0.0.0:8000`

### Terminal 3: Frontend (Keep Running)

```powershell
cd 'c:\Users\Earch\Desktop\ai legal'
npm run dev
```

- [ ] Frontend shows `Local: http://localhost:5173/`
- [ ] No errors in console
- [ ] Vite ready message appears

## ✅ Health Checks

### Check Backend Health

```powershell
curl http://localhost:8000/api/health
# Expected: {"status":"ok"}
```

- [ ] Returns `{"status":"ok"}`

### Check Frontend Loading

Open browser: **http://localhost:5173**

- [ ] Page loads without errors
- [ ] No red errors in browser console (F12)
- [ ] All UI components visible

### Check Ollama

```bash
ollama list
# Should show "mistral" in the list
```

- [ ] Mistral model listed
- [ ] Model size shows (e.g., "3.5GB")

## ✅ Basic Functionality Test

### 1. Upload a Document

```powershell
# Create test file
@"
SAMPLE CONTRACT

Parties:
- Seller: ABC Inc.
- Buyer: XYZ Corp.

Terms:
- Price: $50,000
- Payment Date: December 31, 2024
- Delivery: January 15, 2025

Penalties:
- Late payment: 1% per month
- Non-performance: 10% discount
"@ | Set-Content sample.txt

# Upload it
curl -F "file=@sample.txt" http://localhost:8000/api/documents/upload

# Save the doc_id from response
```

- [ ] File uploads successfully
- [ ] See response with `doc_id` and `chunks_count`
- [ ] No errors in backend terminal

### 2. Ask a Question

```powershell
# Using the doc_id from above
curl -X POST http://localhost:8000/api/rag/answer `
  -H "Content-Type: application/json" `
  -d '{"doc_id":"YOUR_DOC_ID","question":"What is the total price and payment date?"}'
```

- [ ] Get response with `answer`, `citations`, `retrieved_chunks`
- [ ] Answer includes citations like `[ref:c1]`
- [ ] Chunks show the source text
- [ ] No errors in backend terminal

### 3. Verify Files Stored

```powershell
# Check storage folder
Get-ChildItem 'server/storage/documents' -Recurse

# Should see:
# {doc_id}/original/sample.txt
# {doc_id}/text/extracted.txt
# {doc_id}/chunks/chunks.json
# {doc_id}/chunks/faiss.index (or .npy on Windows)
```

- [ ] `storage/documents/` folder exists
- [ ] Contains subdirectories for your `doc_id`
- [ ] See `chunks.json` file
- [ ] See `faiss.index` or `faiss.index.npy`

## ✅ Frontend UI Test

### In Browser (http://localhost:5173)

1. **Dashboard / Bulk Analysis Section**

   - [ ] Can see upload button
   - [ ] Can upload file from UI
   - [ ] Document appears in list after upload
   - [ ] No console errors (F12)

2. **Chat Assistant Section**

   - [ ] Can select uploaded document
   - [ ] Can type questions
   - [ ] Can see answers with citations
   - [ ] Answers are relevant to document

3. **Settings Section**
   - [ ] Can see settings panel
   - [ ] API connection shows as "ok"
   - [ ] Can change theme/language
   - [ ] Settings save properly

## ✅ Performance Baseline

First run timing (note for future reference):

- [ ] Document upload: **\_** seconds (expect 30-120s)
- [ ] First RAG query: **\_** seconds (expect 15-30s)
- [ ] Second RAG query: **\_** seconds (expect 15-30s)
- [ ] File download: **\_** seconds (expect <1s)

## ✅ Troubleshooting Checklist

If something doesn't work, check these in order:

### Backend won't start

- [ ] Running from repo root? (`cd 'c:\Users\Earch\Desktop\ai legal'`)
- [ ] Virtual environment activated? (`.venv` in terminal prompt)
- [ ] Requirements installed? (`pip install -r requirements.txt`)
- [ ] Ollama running in separate terminal?

### Backend runs but frontend can't reach it

- [ ] Can curl backend? (`curl http://localhost:8000/api/health`)
- [ ] Port 8000 open? (check firewall)
- [ ] No other process on port 8000? (`netstat -ano | findstr :8000`)

### Upload fails

- [ ] Ollama terminal showing `>>>`?
- [ ] Backend showing requests? (check terminal output)
- [ ] File is valid text/PDF? (try simple .txt first)
- [ ] Disk space available? (`Get-Volume`)

### Query returns generic answer

- [ ] Document uploaded successfully? (check response had `chunks_count > 0`)
- [ ] Chunks created? (check `server/storage/documents/{doc_id}/chunks/chunks.json`)
- [ ] Question is relevant to document content?

### Slow performance

- [ ] First upload with embeddings? (normal: 1-3 minutes)
- [ ] Ollama responsive? (`curl http://localhost:11434/api/health`)
- [ ] Sufficient CPU? (check CPU usage in Task Manager)
- [ ] Large document? (>1000 pages takes longer)

## ✅ What's Working

After passing these checks, you have:

- ✅ Document upload with text extraction (PDF & TXT)
- ✅ Intelligent chunking (~800 tokens, 150 overlap)
- ✅ Vector embeddings via Ollama Mistral
- ✅ Fast similarity search (FAISS or NumPy)
- ✅ RAG question-answering with citations
- ✅ Anti-hallucination enforcement
- ✅ File storage and downloads
- ✅ Full frontend-backend integration
- ✅ Settings management
- ✅ Cross-platform compatibility (Windows/Linux/macOS)

## ✅ Next Steps (After Basic Tests)

1. Try uploading real documents (contracts, PDFs)
2. Test with multiple documents
3. Explore different question types
4. Check citation accuracy
5. Test with larger documents
6. Review stored chunks and embeddings
7. Customize settings
8. Plan production deployment

## ✅ Production Deployment Checklist

When ready for production:

- [ ] Test with real documents and use cases
- [ ] Build frontend: `npm run build` → creates `dist/` folder
- [ ] Deploy backend with production ASGI server (Gunicorn)
- [ ] Set up reverse proxy (nginx) with HTTPS
- [ ] Configure persistent document storage
- [ ] Set up monitoring and logging
- [ ] Test with multiple concurrent users
- [ ] Install FAISS for better performance (Linux/WSL)
- [ ] Add authentication if needed
- [ ] Set up automated backups for documents
- [ ] Test disaster recovery procedures
- [ ] Document system architecture and operations

## 📞 Getting Help

If issues arise:

1. **Check error messages** in terminal output first
2. **Read relevant guide**:

   - `SETUP_AND_RUN.md` - Detailed setup and troubleshooting
   - `QUICK_FIX_SUMMARY.md` - What was fixed
   - `API_TEST_GUIDE.md` - API testing examples
   - `BACKEND_FRONTEND_INTEGRATION.md` - Architecture overview

3. **Common issues**:

   - ModuleNotFoundError → Run from repo root
   - Cannot connect to Ollama → Ensure `ollama run mistral` is running
   - FAISS errors on Windows → Normal, uses NumPy fallback
   - Upload is slow → Expected for first upload (embeddings)

4. **Debug mode**:
   - Backend: `uvicorn server.main:app --log-level debug`
   - Frontend: Press F12 in browser for console logs
   - Ollama: Check Ollama terminal for errors

## 🎉 Success Indicators

You're good to go when you see:

```
✅ Ollama terminal: >>>
✅ Backend terminal: Application startup complete
✅ Frontend terminal: Local: http://localhost:5173/
✅ Browser console: No red errors
✅ Upload: Document appears with chunk count
✅ Query: Gets answer with [ref:c1] citations
✅ Storage: Files in server/storage/documents/
```

---

**You're all set!** The complete AI Legal system is ready.

Open http://localhost:5173 and start using it! 🚀
