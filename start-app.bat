@echo off
echo.
echo ========================================
echo  Smart Transport Alert System
echo ========================================
echo.
echo Starting servers...
echo.

:: Start backend in a new window
echo [*] Starting Backend Server on port 3001...
start "Backend Server" cmd /k cd server && node server.js

:: Wait a moment for backend to start
timeout /t 2 /nobreak

:: Start frontend in a new window
echo [*] Starting Frontend Server on port 5175...
start "Frontend Server" cmd /k npm run dev

echo.
echo ========================================
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:5175
echo ========================================
echo.
echo Press Ctrl+C in each window to stop the servers
echo.
pause
