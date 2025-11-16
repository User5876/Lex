# Ollama PDF Analysis - Troubleshooting Flowchart

## Quick Diagnosis

Start here to identify your issue:

```
❌ Issue Occurring?
│
├─ YES → Continue below
└─ NO → PDF analysis working! 🎉


📍 WHERE IS THE ERROR?
│
├─ "Can't connect to Ollama" → Go to: OLLAMA_NOT_RUNNING
├─ "Model not found" → Go to: NO_MODEL
├─ "Out of memory" or "CUDA error" → Go to: OUT_OF_MEMORY
├─ "Cannot extract PDF text" → Go to: PDF_EXTRACTION_FAILED
├─ "Backend error" or "500 error" → Go to: BACKEND_ERROR
├─ "Very slow analysis" → Go to: SLOW_PERFORMANCE
├─ "Analysis incomplete or wrong" → Go to: INCOMPLETE_ANALYSIS
└─ Something else? → Scroll to bottom for "STILL_STUCK"
```

---

## 🔴 OLLAMA_NOT_RUNNING

**Error message contains:** "Connection refused", "Cannot connect to localhost:11434", "Ollama unavailable"

### Step 1: Check if Ollama is installed

```bash
ollama --version
```

✅ **Got version number?** → Go to Step 2  
❌ **"Command not found"?** → Need to install Ollama (see OLLAMA_SETUP_COMPLETE.md)

### Step 2: Start Ollama

**Windows:**

- Click Ollama in system tray (bottom right)
- Or run in PowerShell: `ollama serve`

**macOS:**

- Open Applications folder > Ollama.app
- Or run in Terminal: `ollama serve`

**Linux:**

```bash
# Background
nohup ollama serve > ollama.log 2>&1 &

# Or foreground
ollama serve
```

### Step 3: Verify Ollama is running

```bash
curl http://localhost:11434/api/tags
```

✅ **Got JSON with models?** → Ollama is running! 🎉  
❌ **Still getting error?** → Go to Step 4

### Step 4: Check port conflicts

```bash
# Windows
netstat -ano | findstr :11434

# macOS/Linux
lsof -i :11434
```

✅ **Process shown?** → Already running, try restarting  
❌ **No output?** → Something else is wrong, check logs

### Step 5: Check Ollama logs

**Windows:**

- Right-click Ollama > Open logs

**macOS:**

- Terminal: `log stream --predicate 'process == "Ollama"'`

**Linux:**

- Check: `tail -f ollama.log` (if you ran it with logging)

**Look for errors like:**

- "CUDA out of memory" → See OUT_OF_MEMORY section
- "GPU not available" → May need CPU-only mode
- "Port already in use" → Another app using port 11434

### ✅ Still stuck? Try nuclear option:

```bash
# Kill all Ollama processes
# Windows:
taskkill /IM ollama.exe /F

# macOS/Linux:
pkill -f ollama

# Wait 5 seconds, then restart
ollama serve
```

---

## 🔴 NO_MODEL

**Error message contains:** "Model not found", "no such file", "llama2:latest not found"

### Step 1: Check what models you have

```bash
ollama list
```

✅ **See at least one model?** → Go to Step 2  
❌ **No models listed?** → Need to download one

### Step 2: Download a model

**Option 1: Recommended for legal docs (4GB)**

```bash
ollama pull llama2
```

**Option 2: Faster (5GB)**

```bash
ollama pull mistral
```

**Option 3: Balanced (4GB)**

```bash
ollama pull neural-chat
```

This takes 2-5 minutes depending on internet speed. **Do not interrupt!**

### Step 3: Verify download completed

```bash
ollama list
```

✅ **Model now shown?** → Model is ready! 🎉

### Step 4: If download failed or hung

```bash
# Remove incomplete model
ollama rm llama2  # or mistral/neural-chat

# Try again with explicit download
ollama pull llama2

# If still stuck, try:
# Windows: Restart computer and try again
# macOS/Linux: Check internet and try again
```

### Step 5: Check backend is using correct model

Edit `server/services/pdf_ollama_processor.py`:

```python
# Line ~10, look for:
DEFAULT_MODEL = "llama2"  # Make sure this model exists!

# Or change to your model:
DEFAULT_MODEL = "mistral"
# or
DEFAULT_MODEL = "neural-chat"
```

Restart backend after changing.

---

## 🔴 OUT_OF_MEMORY

**Error message contains:** "CUDA out of memory", "OOM killer", "Killed", "Memory error"

### Step 1: Check available memory

**Windows:**

```bash
# In Task Manager
# Look at Available RAM in Performance tab
# Should be > 2GB free
```

**macOS/Linux:**

```bash
free -h  # or: memory_pressure (macOS)
```

### Step 2: Close unnecessary apps

- Close browsers (Chrome uses lots of RAM)
- Close IDEs (VS Code, PyCharm)
- Close other programs
- Free up at least 4GB RAM

### Step 3: Restart everything

```bash
# Stop backend
# Ctrl+C in backend terminal

# Stop Ollama
# Exit Ollama (or kill process)

# Wait 10 seconds
# Then restart Ollama
ollama serve

# Then restart backend
python -m uvicorn server.main:app --reload --port 8000
```

### Step 4: Use CPU instead of GPU (if available)

**Windows:**

```bash
# Set environment variable
$env:OLLAMA_NUM_GPU = 0

# Then start
ollama serve
```

**macOS/Linux:**

```bash
OLLAMA_NUM_GPU=0 ollama serve
```

This will be slower but won't run out of GPU memory.

### Step 5: Try smaller model

Current model too large? Switch to smaller:

```bash
# Current (4GB+)
ollama pull llama2

# Try smaller (2GB)
ollama pull orca-mini

# Update backend
# Edit: server/services/pdf_ollama_processor.py
DEFAULT_MODEL = "orca-mini"

# Restart backend
```

### Step 6: Reduce context size

Edit `server/services/pdf_ollama_processor.py`:

```python
# Find this line (~line 45):
truncated_text = text[:8000]

# Reduce to:
truncated_text = text[:4000]  # Use smaller context

# Or even smaller:
truncated_text = text[:2000]
```

Restart backend after changing.

---

## 🔴 PDF_EXTRACTION_FAILED

**Error message contains:** "Cannot extract text", "PDF processing failed", "pytesseract error", "No readable text"

### Step 1: Verify PDF is valid

```bash
# Try opening PDF in reader
# Does it open? Can you read it?
```

✅ **PDF opens fine?** → Go to Step 2  
❌ **PDF corrupted?** → Try different PDF file

### Step 2: Check if PDF is text-based or scanned

**Text-based PDF:**

- Can copy/paste text from PDF reader
- Digital extraction should work

**Scanned PDF:**

- Image of document
- Needs OCR (slower)
- Should auto-detect and use

### Step 3: Verify OCR is installed (if needed)

```bash
python -c "import pytesseract; print(pytesseract.get_tesseract_version())"
```

✅ **Got version?** → OCR installed, go to Step 4  
❌ **ModuleNotFoundError?** → Install it:

```bash
pip install pytesseract pillow

# Also need Tesseract binary:
# Windows: choco install tesseract (or download from GitHub)
# macOS: brew install tesseract
# Linux: sudo apt-get install tesseract-ocr
```

### Step 4: Check requirements are met

```bash
# Verify all PDF packages
pip list | findstr -i pdf  # Windows
pip list | grep pdf         # macOS/Linux

# Should see:
# PyPDF2
# pillow
# pdf2image
```

### Step 5: Test with sample PDF

Use one of the sample documents:

- `src/components/SampleDocumentsPanel.tsx` has sample PDFs
- Or try uploading a simple text PDF

### Step 6: Check error logs

```bash
# Look at backend output for detailed error:
# Scroll up in backend terminal to see full error

# Common errors:
# "Poppler not found" → pip install python-poppler-qt5
# "Tesseract not in PATH" → Reinstall tesseract or add to PATH
# "Password protected PDF" → Can't process encrypted PDFs
```

### Step 7: Nuclear option - reinstall packages

```bash
# Remove and reinstall
pip uninstall PyPDF2 pillow pdf2image pytesseract -y
pip install PyPDF2 pillow pdf2image pytesseract

# Restart backend
```

---

## 🔴 BACKEND_ERROR

**Error message:** "500 Internal Server Error", "Unhandled exception", "KeyError", "AttributeError"

### Step 1: Check backend logs

Look at terminal where backend is running. Find the error:

```
ERROR: Exception in ASGI application
Traceback:
  File "server/routers/ollama_pdf.py", line X, in ...
  ...
  KeyError: 'summary'  # Example error
```

### Step 2: Match error to likely cause

| Error                 | Cause                         | Fix                               |
| --------------------- | ----------------------------- | --------------------------------- |
| `KeyError: 'summary'` | Ollama response missing field | Restart Ollama                    |
| `FileNotFoundError`   | PDF file missing              | Check upload worked               |
| `Connection refused`  | Ollama not running            | Start Ollama                      |
| `CUDA out of memory`  | Not enough GPU RAM            | See OUT_OF_MEMORY                 |
| `ModuleNotFoundError` | Package not installed         | `pip install -r requirements.txt` |

### Step 3: Restart everything

```bash
# Kill backend (Ctrl+C)

# Kill Ollama
# (or exit/close it)

# Kill Python processes
# Windows: taskkill /IM python.exe /F
# macOS/Linux: pkill -f python

# Wait 10 seconds

# Start Ollama
ollama serve

# Start backend
python -m uvicorn server.main:app --reload --port 8000
```

### Step 4: Check single API endpoint

```bash
# Test Ollama status endpoint (simplest)
curl http://localhost:8000/api/ollama-pdf/ollama-status

# Should return:
{"status":"available","available":true,"message":"..."}

# If error, Ollama not responding
```

### Step 5: Enable debug logging

Edit `server/routers/ollama_pdf.py`, line ~5:

```python
logger = logging.getLogger(__name__)
logger.setLevel(logging.DEBUG)  # Add this

# Then restart backend
```

Now you'll see detailed logs in the terminal.

### Step 6: Still broken?

Try fresh backend:

```bash
# Stop backend
# Stop Ollama

# Clear Python cache
# Windows: rmdir /s __pycache__
# macOS/Linux: find . -type d -name __pycache__ -exec rm -r {} +

# Reinstall requirements
pip install --force-reinstall -r server/requirements.txt

# Restart everything
```

---

## 🔴 SLOW_PERFORMANCE

**Analysis takes too long:** >2 minutes per PDF

### Step 1: Check what's slow

First PDF takes ~1 minute:

- **Normal** - First load takes time as model loads into RAM
- **Subsequent** - Should be 30-60 seconds

### Step 2: Identify bottleneck

| What's slow     | Indicator                             | Fix                                     |
| --------------- | ------------------------------------- | --------------------------------------- |
| PDF extraction  | Progress shows in backend for 30+ sec | Use smaller PDFs or optimize extraction |
| Ollama analysis | Backend waiting on port 11434         | Use faster model or add RAM             |
| FAISS indexing  | After analysis, still processing      | Normal for large docs                   |

### Step 3: Use faster model

Current: `llama2` (slow, 7B params)

Faster options:

```bash
# Download faster model
ollama pull mistral  # Faster, 7B
# or
ollama pull neural-chat  # Optimized, 7B
# or
ollama pull orca-mini  # Smallest, 3B

# Update backend:
# Edit: server/services/pdf_ollama_processor.py
DEFAULT_MODEL = "mistral"  # or neural-chat or orca-mini

# Restart backend
```

### Step 4: Reduce processing

Edit `server/services/pdf_ollama_processor.py`:

```python
# Line ~45: Reduce text size
truncated_text = text[:4000]  # Was 8000

# Line ~100: Reduce analysis depth
# Comment out rarely-used analysis:
# analysis["compliance_check"] = ...  # Skip complex analysis

# Restart backend
```

### Step 5: Check system resources

```bash
# While analysis is running, check:
# Windows: Task Manager > Performance
#   - CPU should be ~80-100%
#   - GPU should be high (if CUDA enabled)
#   - RAM should have >500MB free

# If all low, Ollama might not be using GPU
# See OUT_OF_MEMORY section for CPU/GPU fix
```

### Step 6: Parallel uploads not supported

**Note:** Current setup processes one PDF at a time. If you upload while one is processing, it waits in queue.

---

## 🔴 INCOMPLETE_ANALYSIS

**Analysis missing fields:** No summary, empty risks, missing clauses

### Step 1: Check Ollama output

Add debugging to `server/services/pdf_ollama_processor.py`:

```python
# After Ollama response, add:
print("DEBUG: Ollama response:", response)  # See what we got

# Restart backend and check terminal output
```

### Step 2: If Ollama is returning empty

Problem: Ollama sometimes returns incomplete JSON

Solution: Ensure you're using recent model:

```bash
# Update model
ollama pull llama2:latest  # Get newest version

# And try neural-chat (more reliable)
ollama pull neural-chat
```

### Step 3: Check prompt

Edit `server/services/pdf_ollama_processor.py` and look for prompt sections:

```python
# Line ~150: Summary prompt
prompt = f"""Analyze this legal document...
"""

# If response is incomplete, prompt might be too complex
# Try simpler prompt:
prompt = f"""Summarize this document in 3-5 sentences:\n\n{truncated_text}"""
```

### Step 4: Reduce text size

Ollama might struggle with large context:

```python
# Edit line ~45:
truncated_text = text[:4000]  # Reduce from 8000
```

---

## 🔴 STILL_STUCK

### Option 1: Full diagnostic

```bash
python check_ollama_setup.py
```

This runs 6 tests and shows exactly what's wrong.

### Option 2: Reinstall everything

**Fresh start (takes 15 minutes):**

```bash
# 1. Stop all services (Ctrl+C, close Ollama)

# 2. Remove models (clears space)
ollama rm llama2
ollama rm mistral

# 3. Clear Python cache
# Windows:
cd /d "c:\Users\Earch\Desktop\ai legal"
for /r . %d in (__pycache__) do @if exist "%d" rmdir /s /q "%d"

# macOS/Linux:
find . -type d -name __pycache__ -exec rm -r {} +

# 4. Reinstall everything
cd server
pip install --force-reinstall -r requirements.txt

# 5. Restart from OLLAMA_SETUP_COMPLETE.md Step 1
```

### Option 3: Check specific file

**Backend not loading?**

```bash
python -c "from server.services.pdf_ollama_processor import OllamaPDFProcessor; print('OK')"
```

Should print "OK". If error, paste it.

**Frontend service not loading?**

```bash
# In frontend terminal:
npm run dev
# Check browser console for errors
```

### Option 4: Check ports

```bash
# Ollama should run on 11434
# Backend should run on 8000
# Frontend should run on 5173

# Windows - check what's running where:
netstat -ano | findstr LISTENING

# Look for:
# :11434 - Ollama
# :8000 - Backend
# :5173 - Frontend (if dev server)
```

### Option 5: Ask for help with specifics

When reporting issue, provide:

```bash
# 1. Your error message (exact text)

# 2. This diagnostic output:
ollama --version
python --version
ollama list
curl http://localhost:11434/api/tags

# 3. Your system (Windows/Mac/Linux, RAM, GPU?)

# 4. What you were doing when it failed
```

---

## 🎯 Decision Tree for Common Issues

```
START
│
├─ Ollama command not found?
│   └─ Install from https://ollama.ai
│
├─ Ollama installed but won't start?
│   ├─ Windows: Check system tray or run: ollama serve
│   ├─ macOS: Open Applications/Ollama
│   └─ Linux: Run: ollama serve
│
├─ Ollama running but says "no models"?
│   └─ Run: ollama pull llama2
│
├─ Backend gives error?
│   ├─ Check if Ollama is running: curl http://localhost:11434/api/tags
│   ├─ Check backend status: curl http://localhost:8000/api/health
│   └─ Restart both services
│
├─ PDF upload fails?
│   ├─ Try sample PDF first
│   ├─ Make sure PDF is not corrupted
│   └─ Check PDF is not password protected
│
├─ Analysis takes forever?
│   ├─ Try faster model: ollama pull mistral
│   ├─ Add RAM (4GB → 8GB+)
│   └─ Reduce context size in processor
│
└─ Still stuck?
    └─ Run: python check_ollama_setup.py
```

---

## 📞 Still Need Help?

1. **Check logs first:**

   - Backend terminal: scroll up to see error
   - Browser console: F12 → Console tab
   - Ollama logs: In app menu or `log stream` command

2. **Run diagnostic:**

   ```bash
   python check_ollama_setup.py
   ```

3. **Try fresh restart:**

   - Kill all processes
   - Close all apps
   - Restart Ollama
   - Restart backend
   - Reload browser

4. **Provide full context:**
   - Exact error message
   - Your system specs
   - Output of: `ollama list`, `curl localhost:11434/api/tags`

Good luck! 🚀
