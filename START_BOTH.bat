@echo off
title Smart AgriAdvisor - Launch
echo.
echo ========================================
echo   Smart AgriAdvisor Application
echo ========================================
echo.
echo Starting both Backend and Frontend servers...
echo.
echo [1/2] Starting Backend (Django)...
start "Backend Server" cmd /k "cd backend && call venv\Scripts\activate && python manage.py runserver"
timeout /t 3 /nobreak > nul
echo [2/2] Starting Frontend (React)...
start "Frontend Server" cmd /k "cd frontend && npm start"
echo.
echo ========================================
echo   Servers Starting!
echo ========================================
echo.
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo Two new terminal windows will open.
echo Close this window or press any key.
pause
