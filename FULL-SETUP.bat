@echo off
echo ========================================
echo  EDONA TRAVEL - COMPLETE SETUP
echo ========================================
echo.
echo This will:
echo 1. Install frontend dependencies
echo 2. Create database and run migrations
echo 3. Start both servers
echo.
pause

REM Install frontend dependencies
echo.
echo [1/4] Installing frontend dependencies...
cd /d "%~dp0frontend"
call npm install

REM Check if database exists and create if needed
echo.
echo [2/4] Setting up database...
echo.
echo Please enter your MySQL root password when prompted:
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS edona_travel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

REM Run migrations
echo.
echo [3/4] Running database migrations...
cd /d "%~dp0backend"
mysql -u root -p edona_travel < migrations/001_create_offers.sql
mysql -u root -p edona_travel < migrations/002_create_destinations.sql
mysql -u root -p edona_travel < migrations/003_create_users.sql
mysql -u root -p edona_travel < migrations/004_create_bookings.sql

echo.
echo ========================================
echo  SETUP COMPLETE!
echo ========================================
echo.
echo [4/4] Starting servers...
echo.
echo To start the application:
echo   1. Double-click: start-backend.bat
echo   2. Double-click: start-frontend.bat
echo.
echo Then visit: http://localhost:5173
echo.
pause
