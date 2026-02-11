@echo off
echo ========================================
echo Starting EduVerse Project Setup
echo ========================================

echo.
echo Step 1: Setting up Backend
echo --------------------------
cd backend
echo Installing backend dependencies...
npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

echo Starting backend server in background...
start "EduVerse Backend" cmd /c "npm run dev"
cd ..

echo.
echo Step 2: Setting up Frontend
echo ---------------------------
cd frontend
echo Installing frontend dependencies...
npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies
    pause
    exit /b 1
)

echo Starting frontend development server in background...
start "EduVerse Frontend" cmd /c "npm run dev"
cd ..

echo.
echo ========================================
echo EduVerse Project Started Successfully!
echo ========================================
echo.
echo Backend API: http://localhost:5000
echo Frontend App: http://localhost:5173
echo.
echo Press any key to close this window...
pause >nul
