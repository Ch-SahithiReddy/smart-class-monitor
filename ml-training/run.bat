@echo off
echo ============================================================
echo SPAR Face Recognition Training
echo ============================================================
echo.

echo Checking setup...
python test_setup.py

if errorlevel 1 (
    echo.
    echo Setup test failed. Please fix the issues above.
    pause
    exit /b 1
)

echo.
echo ============================================================
echo Starting Training...
echo ============================================================
echo.

python train.py

if errorlevel 1 (
    echo.
    echo Training failed. Check the error messages above.
    pause
    exit /b 1
)

echo.
echo ============================================================
echo Training Complete!
echo ============================================================
echo.
echo To test recognition, run:
echo   python inference.py data/student_images/student_001/img1.jpeg
echo.
echo Or for live camera:
echo   python inference.py
echo.
pause
