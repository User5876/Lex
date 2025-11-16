<#
Grant Full Control for the current user to the server storage directory.
Run this script from the repository root as Administrator if you see permission errors.
#>
param(
    [string]$RepoRoot = (Get-Location).Path
)

$target = Join-Path $RepoRoot "server\storage\documents"
if (-not (Test-Path $target)) {
    Write-Output "Creating target directory: $target"
    New-Item -ItemType Directory -Path $target -Force | Out-Null
}

$user = $env:USERNAME
Write-Output "Granting FullControl to $user on $target (recursively)..."

# Add permissions recursively
try {
    icacls $target /grant "$user:(OI)(CI)F" /T | Write-Output
    Write-Output "Permissions updated successfully."
} catch {
    Write-Error "Failed to update permissions: $_"
}
