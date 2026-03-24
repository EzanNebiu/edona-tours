@echo off
echo ========================================
echo  STARTING EDONA TRAVEL FRONTEND
echo ========================================
echo.
echo Installing dependencies (if needed)...
echo.

cd /d "%~dp0frontend"

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing npm packages...
    call npm install
)

echo.
echo ========================================
echo  STARTING VITE DEV SERVER
echo ========================================
echo.
echo Frontend will be available at http://localhost:5173
echo Press CTRL+C to stop the server
echo.
echo ========================================

call npm run dev

pause
