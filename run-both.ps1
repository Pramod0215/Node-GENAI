# PowerShell script to run both frontend and backend
Write-Host "🚀 Starting Hospital Management System" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Start backend in background
Write-Host "🔧 Starting backend server..." -ForegroundColor Blue
$backendJob = Start-Job -ScriptBlock {
    Set-Location ".\backend"
    npm start
}

# Wait for backend to start
Start-Sleep -Seconds 3

# Start frontend
Write-Host "🎨 Starting frontend server..." -ForegroundColor Blue
Set-Location ".\frontend"
npm run dev

# Clean up background job when done
Stop-Job -Id $backendJob.Id
Remove-Job -Id $backendJob.Id