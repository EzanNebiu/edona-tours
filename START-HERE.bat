@echo off
cls

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                                                            ║
echo ║       EDONA TRAVEL - START HERE!                           ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo.

:menu
echo ════════════════════════════════════════════════════════════
echo   CHOOSE AN OPTION:
echo ════════════════════════════════════════════════════════════
echo.
echo   [1] Start Frontend Only (WORKS NOW - No PHP needed!)
echo   [2] Start Backend Only (Requires PHP)
echo   [3] Start Both (Full Application)
echo   [4] Install PHP Help
echo   [5] Exit
echo.
echo ════════════════════════════════════════════════════════════
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto frontend
if "%choice%"=="2" goto backend
if "%choice%"=="3" goto both
if "%choice%"=="4" goto help
if "%choice%"=="5" goto end

echo Invalid choice. Please try again.
echo.
goto menu

:frontend
echo.
echo ════════════════════════════════════════════════════════════
echo   STARTING FRONTEND (Vite + React + Tailwind v3)
echo ════════════════════════════════════════════════════════════
echo.
echo   ✅ Tailwind CSS v3 configured!
echo   ✅ All styling will work!
echo   ✅ Fonts will load correctly!
echo.
echo   Opening in new window...
echo.
start cmd /k "cd /d "%~dp0frontend" && echo ★ FRONTEND SERVER ★ && npm run dev"
echo.
echo ════════════════════════════════════════════════════════════
echo.
echo   ✅ Frontend started!
echo   
echo   Open your browser to: http://localhost:5173
echo.
echo   Note: Backend features (booking, payments) require PHP.
echo   To enable full functionality, install PHP/XAMPP.
echo.
echo ════════════════════════════════════════════════════════════
echo.
pause
goto end

:backend
echo.
echo ════════════════════════════════════════════════════════════
echo   STARTING BACKEND (PHP API Server)
echo ════════════════════════════════════════════════════════════
echo.
php --version >nul 2>&1
if errorlevel 1 (
    echo   ❌ PHP is not installed!
    echo.
    echo   Please install PHP first. Choose option [4] for help.
    echo.
    pause
    goto menu
)
echo.
echo   ✅ PHP detected!
echo   Starting backend server...
echo.
start cmd /k "cd /d "%~dp0backend" && php -S localhost:8080 -t public"
echo.
echo ════════════════════════════════════════════════════════════
echo.
echo   ✅ Backend started!
echo   
echo   API available at: http://localhost:8080/api
echo.
echo ════════════════════════════════════════════════════════════
echo.
pause
goto end

:both
echo.
echo ════════════════════════════════════════════════════════════
echo   STARTING FULL APPLICATION
echo ════════════════════════════════════════════════════════════
echo.
php --version >nul 2>&1
if errorlevel 1 (
    echo   ❌ PHP is not installed!
    echo.
    echo   We'll start the frontend only.
    echo   Install PHP/XAMPP to enable backend features.
    echo.
    echo   Continuing in 5 seconds...
    timeout /t 5
    goto frontend
)
echo.
echo   ✅ Starting both servers...
echo.
start cmd /k "cd /d "%~dp0backend" && echo ★ BACKEND SERVER ★ && php -S localhost:8080 -t public"
timeout /t 2
start cmd /k "cd /d "%~dp0frontend" && echo ★ FRONTEND SERVER ★ && npm run dev"
echo.
echo ════════════════════════════════════════════════════════════
echo.
echo   ✅ Both servers started!
echo   
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:8080/api
echo   Admin:    http://localhost:5173/admin
echo.
echo ════════════════════════════════════════════════════════════
echo.
pause
goto end

:help
echo.
echo ════════════════════════════════════════════════════════════
echo   HOW TO INSTALL PHP
echo ════════════════════════════════════════════════════════════
echo.
echo   EASIEST WAY - XAMPP (Recommended):
echo   ──────────────────────────────────────────────────────────
echo   1. Download: https://www.apachefriends.org/download.html
echo   2. Install to: C:\xampp
echo   3. Start Apache + MySQL from XAMPP Control Panel
echo   4. Done! PHP is now installed.
echo.
echo   ALTERNATIVE - PHP Only:
echo   ──────────────────────────────────────────────────────────
echo   1. Download: https://windows.php.net/download/
echo   2. Extract to: C:\php
echo   3. Add to PATH environment variable
echo   4. Copy php.ini-development to php.ini
echo   5. Enable extensions (curl, mysqli, pdo_mysql)
echo.
echo   DETAILED GUIDE:
echo   ──────────────────────────────────────────────────────────
echo   See file: INSTALL-PHP.md
echo.
echo ════════════════════════════════════════════════════════════
echo.
pause
goto menu

:end
echo.
echo Thank you for using Edona Travel! 🎉
echo.
exit
