#!/bin/bash

echo "========================================"
echo "SPAR ML Training Setup"
echo "========================================"
echo ""

echo "[1/4] Checking Docker..."
if ! command -v docker &> /dev/null; then
    echo "ERROR: Docker is not installed"
    echo "Please install Docker from https://www.docker.com/"
    exit 1
fi
echo "✓ Docker is installed"

echo ""
echo "[2/4] Starting MongoDB..."
if docker ps | grep -q mongodb-spar; then
    echo "✓ MongoDB is already running"
else
    echo "Starting new MongoDB container..."
    docker run -d --name mongodb-spar -p 27017:27017 \
      -e MONGO_INITDB_ROOT_USERNAME=admin \
      -e MONGO_INITDB_ROOT_PASSWORD=password123 \
      mongo:latest
    sleep 5
fi

echo ""
echo "[3/4] Installing Python dependencies..."
pip install -r requirements.txt

echo ""
echo "[4/4] Checking folder structure..."
mkdir -p data/student_images
mkdir -p models

echo ""
echo "========================================"
echo "✓ Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Add student images to: data/student_images/student_XXX/"
echo "2. Run training: python train.py"
echo "3. Test recognition: python inference.py test_image.jpg"
echo ""
