@echo off
title Smart AgriAdvisor - Backend Server
cd backend
call venv\Scripts\activate
echo.
echo ========================================
echo   Smart AgriAdvisor Backend Server
echo ========================================
echo.
echo Starting Django server...
echo Backend will be available at: http://localhost:8000
echo.
python manage.py runserver
pause
