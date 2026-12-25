@echo off
cls
echo ============================================================
echo SPAR ML Training - Automated Check and Run
echo ============================================================
echo.

echo [Step 1/6] Checking Docker...
docker --version >nul 2>&1
if errorlevel 1 (
    echo   X Docker is not installed
    echo   Please install Docker Desktop from https://www.docker.com/
    pause
    exit /b 1
)
echo   OK Docker is installed

echo.
echo [Step 2/6] Checking if Docker is running...
docker ps >nul 2>&1
if errorlevel 1 (
    echo   X Docker Desktop is not running
    echo.
    echo   ACTION REQUIRED:
    echo   1. Open Docker Desktop from Start Menu
    echo   2. Wait for it to fully start (whale icon steady)
    echo   3. Run this script again
    echo.
    pause
    exit /b 1
)
echo   OK Docker is running

echo.
echo [Step 3/6] Checking MongoDB...
docker ps | findstr mongodb-spar >nul 2>&1
if errorlevel 1 (
    echo   MongoDB not running. Starting...
    docker start mongodb-spar >nul 2>&1
    if errorlevel 1 (
        echo   Creating new MongoDB container...
        docker run -d --name mongodb-spar -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=password123 mongo:latest
        timeout /t 5 /nobreak >nul
    )
)
echo   OK MongoDB is running

echo.
echo [Step 4/6] Checking Python packages...
cd ml-training
python -c "import pymongo, cv2, numpy" >nul 2>&1
if errorlevel 1 (
    echo   Some packages missing. Installing...
    pip install pymongo opencv-python numpy pillow scikit-learn python-dotenv
)
echo   OK Basic packages installed

echo.
echo [Step 5/6] Running setup test...
python test_setup.py
if errorlevel 1 (
    echo.
    echo   Setup test failed. Please fix issues above.
    pause
    exit /b 1
)

echo.
echo [Step 6/6] Ready to train!
echo.
choice /C YN /M "Do you want to start training now"
if errorlevel 2 goto :end
if errorlevel 1 goto :train

:train
echo.
echo ============================================================
echo Starting Training...
echo ============================================================
python train.py

if errorlevel 1 (
    echo.
    echo Training failed. Check errors above.
    pause
    exit /b 1
)

echo.
echo ============================================================
echo Training Complete!
echo ============================================================
echo.
choice /C YN /M "Do you want to test recognition now"
if errorlevel 2 goto :end
if errorlevel 1 goto :test

:test
echo.
echo ============================================================
echo Testing Recognition...
echo ============================================================
python inference.py data/student_images/student_001/img1.jpeg
echo.

:end
echo.
echo ============================================================
echo Done!
echo ============================================================
echo.
echo To test again: python inference.py path/to/image.jpg
echo For live camera: python inference.py
echo.
pause
