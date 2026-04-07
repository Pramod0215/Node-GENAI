# PowerShell script to start backend with available port
Write-Host "🚀 Starting Hospital Management System Backend" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green

Set-Location ".\backend"

# Function to find available port
function Find-AvailablePort {
    param([int]$startPort = 4000)
    for ($port = $startPort; $port -lt 4100; $port++) {
        try {
            $tcpClient = New-Object System.Net.Sockets.TcpClient
            $tcpClient.Connect("127.0.0.1", $port)
            $tcpClient.Close()
        } catch {
            return $port
        }
    }
    throw "No available ports found"
}

try {
    $availablePort = Find-AvailablePort
    Write-Host "✅ Found available port: $availablePort" -ForegroundColor Green

    # Update .env file
    $envContent = Get-Content ".env" -Raw
    $envContent = $envContent -replace 'PORT=\d+', "PORT=$availablePort"
    Set-Content ".env" -Value $envContent

    Write-Host "🔧 Updated .env with port $availablePort" -ForegroundColor Blue
    Write-Host "🚀 Starting server..." -ForegroundColor Green
    Write-Host ""

    # Start the server
    npm start

} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
    Read-Host "Press Enter to exit"
}