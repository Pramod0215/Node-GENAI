@echo off
echo 🚀 Starting Hospital Management System
echo ======================================

cd backend

REM Try to find an available port starting from 4000
for /L %%p in (4000,1,4100) do (
    netstat -ano | findstr :%%p >nul 2>&1
    if errorlevel 1 (
        echo ✅ Found available port: %%p
        echo Starting backend server on port %%p...
        set PORT=%%p
        goto :start_server
    )
)

echo ❌ No available ports found between 4000-4100
pause
exit /b 1

:start_server
REM Update .env file with the available port
echo PORT=%PORT% > .env.tmp
for /f "tokens=*" %%a in (.env) do (
    echo %%a | findstr /v "^PORT=" >> .env.tmp
)
move /y .env.tmp .env >nul 2>&1

REM Start the server
npm start

pause