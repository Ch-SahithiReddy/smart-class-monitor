@echo off
echo ========================================
echo SPAR ML Training Setup
echo ========================================
echo.

echo [1/4] Checking Docker...
docker --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker is not installed or not in PATH
    echo Please install Docker Desktop from https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)
echo OK: Docker is installed

echo.
echo [2/4] Starting MongoDB...
docker ps | findstr mongodb-spar >nul 2>&1
if errorlevel 1 (
    echo Starting new MongoDB container...
    docker run -d --name mongodb-spar -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=password123 mongo:latest
    timeout /t 5 /nobreak >nul
) else (
    echo MongoDB is already running
)

echo.
echo [3/4] Installing Python dependencies...
pip install -r requirements.txt

echo.
echo [4/4] Checking folder structure...
if not exist "data\student_images" mkdir data\student_images
if not exist "models" mkdir models

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Add student images to: data\student_images\student_XXX\
echo 2. Run training: python train.py
echo 3. Test recognition: python inference.py test_image.jpg
echo.
pause
