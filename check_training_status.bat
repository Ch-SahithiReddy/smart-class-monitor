@echo off
cls
echo ============================================================
echo SPAR ML Training - Status Checker
echo ============================================================
echo.

echo Checking Docker containers...
docker ps --format "table {{.Names}}\t{{.Status}}" | findstr "mongodb-spar ml-training"

echo.
echo ============================================================
echo Checking if model file exists...
echo ============================================================
if exist "ml-training\models\face_recognition_model.pkl" (
    echo [SUCCESS] Training is COMPLETE!
    echo Model file found: ml-training\models\face_recognition_model.pkl
    echo.
    echo You can now test recognition:
    echo   cd ml-training
    echo   python inference.py data/student_images/student_001/img1.jpeg
) else (
    echo [IN PROGRESS] Training is still running...
    echo Model file not found yet.
    echo.
    echo To see live progress, run:
    echo   docker-compose logs -f ml-training
)

echo.
echo ============================================================
echo Recent Docker logs (last 20 lines):
echo ============================================================
docker-compose logs --tail=20 ml-training 2>nul

echo.
echo ============================================================
echo Run this script again to check status
echo ============================================================
pause
