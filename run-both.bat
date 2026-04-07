@echo off
echo 🚀 Starting Hospital Management System
echo =====================================

REM Start backend in background
start "Backend Server" cmd /c "cd backend && npm start"

REM Wait a moment for backend to start
timeout /t 3 /nobreak > nul

REM Start frontend
cd frontend
npm run dev

pause