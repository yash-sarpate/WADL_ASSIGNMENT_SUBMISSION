@echo off
REM Angular Auth App - Automated Setup Script (Windows)

echo.
echo ==========================================
echo Angular Authentication App - Setup
echo ==========================================
echo.

REM Check Node.js installation
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed.
    echo Please install Node.js v18+ from: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo + Node.js found: %NODE_VERSION%

REM Check npm installation
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X npm is not installed.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo + npm found: %NPM_VERSION%
echo.

REM Install dependencies
echo Installing dependencies...
call npm install --legacy-peer-deps

echo.
echo ==========================================
echo + Setup Complete!
echo ==========================================
echo.
echo Starting dev server...
echo The app will open in your browser at:
echo    http://localhost:4200
echo.
echo To stop the server, press Ctrl+C
echo ==========================================
echo.

REM Start the dev server
call npm start
pause
