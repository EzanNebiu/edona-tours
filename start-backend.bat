@echo off
echo ========================================
echo  STARTING EDONA TRAVEL BACKEND
echo ========================================
echo.
echo Backend server starting on http://localhost:8080
echo Press CTRL+C to stop the server
echo.
echo ========================================

cd /d "%~dp0backend"
php -S localhost:8080 -t public

pause
