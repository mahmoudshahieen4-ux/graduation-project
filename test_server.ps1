$process = Start-Process node -ArgumentList "dist/server.cjs" -NoNewWindow -PassThru
Start-Sleep 3
try {
    $result = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -Method Get -TimeoutSec 5
    Write-Host "Status: $($result.StatusCode)"
    Write-Host "Response: $($result.Content)"
} catch {
    Write-Host "Error: $_"
}