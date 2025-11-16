#!/usr/bin/env pwsh
# FastAPI Backend Server Startup Script
# Usage: .\run_server.ps1

$ErrorActionPreference = "Continue"

$repoRoot = Get-Location
$serverDir = Join-Path $repoRoot "server"
$venvPath = Join-Path $serverDir ".venv"
$activateScript = Join-Path $venvPath "Scripts\Activate.ps1"

Write-Host "`n╔═════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   FastAPI Backend Server Startup        ║" -ForegroundColor Cyan
Write-Host "╚═════════════════════════════════════════╝`n" -ForegroundColor Cyan

# Check virtual environment
if (-not (Test-Path $venvPath)) {
    Write-Host "❌ Virtual environment not found!" -ForegroundColor Red
    Write-Host "   Location: $venvPath`n" -ForegroundColor Red
    Write-Host "Create it with:" -ForegroundColor Yellow
    Write-Host "  python -m venv $venvPath" -ForegroundColor Yellow
    Write-Host "  "&" `"$activateScript`"" -ForegroundColor Yellow
    Write-Host "  pip install -r requirements.txt`n" -ForegroundColor Yellow
    exit 1
}

# Activate virtual environment
if (Test-Path $activateScript) {
    Write-Host "✅ Activating virtual environment..." -ForegroundColor Green
    & $activateScript
} else {
    Write-Host "❌ Activation script not found!" -ForegroundColor Red
    exit 1
}

# Verify Python is accessible
$pythonPath = (Get-Command python -ErrorAction SilentlyContinue).Source
if ($pythonPath) {
    Write-Host "✅ Python: $pythonPath" -ForegroundColor Green
} else {
    Write-Host "❌ Python not found in PATH!" -ForegroundColor Red
    exit 1
}

# Check if Ollama is running
Write-Host "`n⏳ Checking if Ollama is running..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:11434/api/health" -TimeoutSec 2 -ErrorAction SilentlyContinue
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ Ollama is available at http://localhost:11434" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠️  WARNING: Ollama is NOT accessible!" -ForegroundColor Yellow
    Write-Host "    The backend will start, but document processing will fail." -ForegroundColor Yellow
    Write-Host "    Start Ollama with: ollama run mistral`n" -ForegroundColor Yellow
}

# Change to repo root
Set-Location $repoRoot

Write-Host "`n╔═════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   Starting FastAPI Server...            ║" -ForegroundColor Cyan
Write-Host "╚═════════════════════════════════════════╝`n" -ForegroundColor Cyan

Write-Host "📍 Backend URL:      http://localhost:8000" -ForegroundColor Yellow
Write-Host "📍 Health Check:     http://localhost:8000/api/health" -ForegroundColor Yellow
Write-Host "📍 API Docs:         http://localhost:8000/docs" -ForegroundColor Yellow
Write-Host "📍 Press Ctrl+C to stop the server`n" -ForegroundColor Yellow

$env:PYTHONPATH = $repoRoot

# Run uvicorn
Write-Host "Starting uvicorn..." -ForegroundColor Green
uvicorn server.main:app --reload --port 8000 --log-level info 2>&1
