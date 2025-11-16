#!/usr/bin/env pwsh
# Check if Ollama is running on localhost:11434

Write-Host "`n╔════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  Checking Ollama Service...            ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════╝`n" -ForegroundColor Cyan

$ollama_url = "http://localhost:11434/api/health"

try {
    $response = Invoke-WebRequest -Uri $ollama_url -TimeoutSec 2 -ErrorAction Stop
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ Ollama is RUNNING at http://localhost:11434" -ForegroundColor Green
        Write-Host "`nStatus: $($response.Content)`n" -ForegroundColor Green
        exit 0
    }
} catch {
    Write-Host "❌ Ollama is NOT RUNNING or not accessible" -ForegroundColor Red
    Write-Host "`nTo start Ollama, run:" -ForegroundColor Yellow
    Write-Host "  ollama run mistral`n" -ForegroundColor Yellow
    Write-Host "Or visit: https://ollama.ai to install Ollama`n" -ForegroundColor Yellow
    exit 1
}
