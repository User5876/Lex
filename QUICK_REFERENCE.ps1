Dashboard.tsx:424 Warning: Each child in a list should have a unique "key" prop.

Check the render method of `Dashboard`. See https://reactjs.org/link/warning-keys for more information.
    at MotionDOMComponent (http://localhost:3000/node_modules/.vite/deps/motion_react.js?v=614ac6cd:5395:40)
    at Dashboard (http://localhost:3000/src/components/Dashboard.tsx:33:29)
    at div
    at MotionDOMComponent (http://localhost:3000/node_modules/.vite/deps/motion_react.js?v=614ac6cd:5395:40)
    at PresenceChild (http://localhost:3000/node_modules/.vite/deps/motion_react.js?v=614ac6cd:4371:24)
    at AnimatePresence (http://localhost:3000/node_modules/.vite/deps/motion_react.js?v=614ac6cd:4450:26)
    at div
    at App (http://localhost:3000/src/App.tsx:43:43)

api.ts:38 
 GET http://localhost:8000/api/documents/undefined/summary 404 (Not Found)
getJson	@	api.ts:38
getSummary	@	api.ts:77
handleUpload	@	Dashboard.tsx:127
await in handleUpload		
handleFileSelect	@	Dashboard.tsx:75
Dashboard.tsx:141 Upload failed: Error: {"detail":"Summary not found"}
    at getJson (api.ts:41:11)
    at async handleUpload (Dashboard.tsx:127:7)
handleUpload	@	Dashboard.tsx:141
await in handleUpload		
handleFileSelect	@	Dashboard.tsx:75
#!/usr/bin/env pwsh
# Quick reference - Copy/paste these commands into PowerShell

Write-Host @"
╔══════════════════════════════════════════════════════════════╗
║             QUICK STARTUP REFERENCE                          ║
╚══════════════════════════════════════════════════════════════╝

OPTION 1: START ALL SERVICES (Recommended)
───────────────────────────────────────────

Open 3 PowerShell windows and run these commands:

Window 1 - Start Ollama (Language Model):
  ollama run mistral

Window 2 - Start Backend:
  cd 'c:\Users\Earch\Desktop\ai legal'
  .\run_server.ps1

Window 3 - Start Frontend:
  cd 'c:\Users\Earch\Desktop\ai legal'
  npm run dev

Then open browser: http://localhost:5173


OPTION 2: VERIFY EVERYTHING WORKS
──────────────────────────────────

Test health endpoint:
  curl http://localhost:8000/api/health

Test backend:
  python test_backend.py

Check Ollama status:
  .\check_ollama.ps1


OPTION 3: DEBUG IF SOMETHING IS WRONG
──────────────────────────────────────

Debug imports (slow startup diagnosis):
  python server/debug_startup.py

Test with minimal server (quick check):
  python -m uvicorn server.minimal_main:app --host 0.0.0.0 --port 8000

Verbose startup output (see what's happening):
  python -m uvicorn server.main:app --host 0.0.0.0 --port 8000 --log-level debug

Reinstall dependencies:
  pip install --upgrade -r requirements.txt


COMMON ISSUES & FIXES
─────────────────────

Issue: "Cannot connect to http://localhost:8000"
  → Backend not running. Start it: .\run_server.ps1

Issue: "Connection refused on localhost:11434"
  → Ollama not running. Start it: ollama run mistral

Issue: "Address already in use :8000"
  → Kill process: Get-Process -Id (Get-NetTCPConnection -LocalPort 8000).OwningProcess | Stop-Process

Issue: Backend hangs after "Uvicorn running"
  → Check if Ollama is running: .\check_ollama.ps1
  → If not, start it: ollama run mistral

Issue: Slow startup
  → Debug imports: python server/debug_startup.py
  → Or reinstall: pip install numpy==1.24.3 --force-reinstall


IMPORTANT PORTS
───────────────

Ollama:    http://localhost:11434
Backend:   http://localhost:8000
Frontend:  http://localhost:5173


QUICK URLS
──────────

Health Check:         http://localhost:8000/api/health
API Documentation:    http://localhost:8000/docs
Frontend App:         http://localhost:5173
Ollama Health:        http://localhost:11434/api/health


DOCUMENTATION
──────────────

Quick Start:     START_HERE.md
Detailed Guide:  BACKEND_STARTUP_FIXED.md
Backend Notes:   QUICK_BACKEND_REFERENCE.md


For more help, read START_HERE.md

╔══════════════════════════════════════════════════════════════╗
║  Everything is set up! Just start the services and enjoy! 🚀 ║
╚══════════════════════════════════════════════════════════════╝
"@
