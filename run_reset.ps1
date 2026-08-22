# run_reset.ps1
$ErrorActionPreference = "Stop"

Write-Host "[1/5] Downloading standalone Node.js (this may take a minute)..." -ForegroundColor Cyan
$nodeZipUrl = "https://nodejs.org/dist/v22.5.1/node-v22.5.1-win-x64.zip"
$zipFile = Join-Path $PSScriptRoot "node.zip"
$extractDir = Join-Path $PSScriptRoot "node_portable"

# Download the zip archive
Invoke-WebRequest -Uri $nodeZipUrl -OutFile $zipFile

Write-Host "[2/5] Extracting Node.js archive..." -ForegroundColor Cyan
Expand-Archive -Path $zipFile -DestinationPath $extractDir -Force

# Locate the bin folder
$nodeBinDir = Get-ChildItem -Path $extractDir -Filter "node-v*" -Directory | Select-Object -First 1
$npmCmd = Join-Path $nodeBinDir.FullName "npm.cmd"
$nodeExe = Join-Path $nodeBinDir.FullName "node.exe"

# Add the portable node folder to the PATH for this session so npm subprocesses can find node
$env:PATH = "$($nodeBinDir.FullName);$env:PATH"

Write-Host "[3/5] Installing firebase-admin SDK locally..." -ForegroundColor Cyan
& $npmCmd install firebase-admin@12.7.0

Write-Host "[4/5] Running credential reset script..." -ForegroundColor Cyan
& $nodeExe reset_admin.js

Write-Host "[5/5] Cleaning up temporary Node.js files..." -ForegroundColor Cyan
# Remove temporary zip and folder to keep workspace clean
Remove-Item -Path $zipFile -Force
Remove-Item -Path $extractDir -Recurse -Force

Write-Host "Done! Admin account credentials updated successfully." -ForegroundColor Green
