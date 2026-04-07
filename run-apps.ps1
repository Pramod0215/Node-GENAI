# Hospital Management System - Setup and Run Script
# This script helps you set up MongoDB Atlas and run both frontend and backend

Write-Host "🏥 Hospital Management System Setup" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Check if MongoDB Atlas connection string is configured
$envFile = ".\backend\.env"
$envContent = Get-Content $envFile -Raw

if ($envContent -match "username:password@cluster") {
    Write-Host "⚠️  MongoDB Atlas connection string needs to be configured!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "📋 To set up MongoDB Atlas:" -ForegroundColor Cyan
    Write-Host "1. Go to https://cloud.mongodb.com/"
    Write-Host "2. Create a free account and cluster"
    Write-Host "3. Create a database user"
    Write-Host "4. Get your connection string"
    Write-Host "5. Replace the MONGODB_URI in backend\.env"
    Write-Host ""
    Write-Host "Example connection string format:" -ForegroundColor Gray
    Write-Host "mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/hospital_management?retryWrites=true&w=majority"
    Write-Host ""

    $configureNow = Read-Host "Do you want to configure MongoDB Atlas now? (y/n)"
    if ($configureNow -eq "y") {
        Write-Host "Opening MongoDB Atlas website..." -ForegroundColor Blue
        Start-Process "https://cloud.mongodb.com/"
        $connectionString = Read-Host "Enter your MongoDB Atlas connection string"
        if ($connectionString) {
            $envContent = $envContent -replace 'mongodb\+srv://username:password@cluster\.mongodb\.net/hospital_management\?retryWrites=true&w=majority', $connectionString
            Set-Content -Path $envFile -Value $envContent
            Write-Host "✅ MongoDB connection string updated!" -ForegroundColor Green
        }
    } else {
        Write-Host "❌ Setup cancelled. Please configure MongoDB Atlas first." -ForegroundColor Red
        exit 1
    }
}

# Function to find an available port
function Find-AvailablePort {
    $port = 5000
    while ($true) {
        try {
            $tcpClient = New-Object System.Net.Sockets.TcpClient
            $tcpClient.Connect("127.0.0.1", $port)
            $tcpClient.Close()
            $port++
        } catch {
            return $port
        }
    }
}

# Find available ports
$backendPort = Find-AvailablePort
$frontendPort = 5173  # Vite default port

Write-Host "🔍 Found available ports:" -ForegroundColor Blue
Write-Host "   Backend: $backendPort"
Write-Host "   Frontend: $frontendPort"
Write-Host ""

# Update backend port in .env
$envContent = $envContent -replace 'PORT=\d+', "PORT=$backendPort"
Set-Content -Path $envFile -Value $envContent

# Start backend
Write-Host "🚀 Starting backend server..." -ForegroundColor Green
$backendJob = Start-Job -ScriptBlock {
    param($backendPath, $port)
    Set-Location $backendPath
    npm start
} -ArgumentList (Join-Path $PSScriptRoot "backend"), $backendPort

Start-Sleep -Seconds 3

# Check if backend is running
$backendRunning = Get-Job -Id $backendJob.Id | Where-Object { $_.State -eq "Running" }
if ($backendRunning) {
    Write-Host "✅ Backend server started successfully on port $backendPort" -ForegroundColor Green
} else {
    Write-Host "❌ Backend server failed to start" -ForegroundColor Red
    Get-Job -Id $backendJob.Id | Receive-Job
    exit 1
}

# Start frontend
Write-Host "🎨 Starting frontend server..." -ForegroundColor Green
$frontendJob = Start-Job -ScriptBlock {
    param($frontendPath)
    Set-Location $frontendPath
    npm run dev
} -ArgumentList (Join-Path $PSScriptRoot "frontend")

Start-Sleep -Seconds 5

# Check if frontend is running
$frontendRunning = Get-Job -Id $frontendJob.Id | Where-Object { $_.State -eq "Running" }
if ($frontendRunning) {
    Write-Host "✅ Frontend server started successfully on port $frontendPort" -ForegroundColor Green
} else {
    Write-Host "❌ Frontend server failed to start" -ForegroundColor Red
    Get-Job -Id $frontendJob.Id | Receive-Job
}

Write-Host ""
Write-Host "🎉 Both servers are running!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host "🌐 Frontend: http://localhost:$frontendPort" -ForegroundColor Cyan
Write-Host "🔧 Backend API: http://localhost:$backendPort" -ForegroundColor Cyan
Write-Host "📊 API Health Check: http://localhost:$backendPort/health" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop both servers" -ForegroundColor Yellow

# Wait for user input to keep script running
try {
    while ($true) {
        Start-Sleep -Seconds 1
    }
} finally {
    Write-Host "🛑 Stopping servers..." -ForegroundColor Yellow
    Stop-Job -Id $backendJob.Id, $frontendJob.Id
    Remove-Job -Id $backendJob.Id, $frontendJob.Id
    Write-Host "✅ Servers stopped" -ForegroundColor Green
}