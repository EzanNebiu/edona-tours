@echo off
echo ========================================
echo  DOWNLOADING COMPOSER...
echo ========================================

cd /d "%~dp0backend"

REM Download Composer installer
powershell -Command "Invoke-WebRequest -Uri https://getcomposer.org/installer -OutFile composer-setup.php"

REM Run Composer installer
php composer-setup.php

REM Remove installer
del composer-setup.php

REM Install dependencies
php composer.phar install

echo.
echo ========================================
echo  COMPOSER INSTALLATION COMPLETE!
echo ========================================
echo.
echo Now starting backend server...
echo.

REM Start backend server
php -S localhost:8080 -t public

pause
