@echo off
cls
echo.
echo ╔════════════════════════════════════════════════════╗
echo ║                                                    ║
echo ║   FIXING TAILWIND CSS - REINSTALLING...           ║
echo ║                                                    ║
echo ╚════════════════════════════════════════════════════╝
echo.

cd /d "%~dp0"

echo [1/3] Removing old Tailwind...
call npm uninstall tailwindcss vite

echo.
echo [2/3] Installing Tailwind v3 (stable)...
call npm install tailwindcss@^3.4.1 postcss@^8.4.35 autoprefixer@^10.4.17 vite@^5.1.0 --save-dev

echo.
echo [3/3] Starting dev server...
echo.
echo ════════════════════════════════════════════════════
echo   FRONTEND STARTING...
echo   Open: http://localhost:5173
echo ════════════════════════════════════════════════════
echo.

call npm run dev

pause
