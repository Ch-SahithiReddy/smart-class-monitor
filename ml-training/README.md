# SPAR Face Recognition Training System

This system trains a face recognition model using student images stored in MongoDB.

## Quick Start

### Option 1: Using Docker (Recommended)

```bash
# Start MongoDB and run training
docker-compose up

# Or run in background
docker-compose up -d

# View logs
docker-compose logs -f ml-training
```

### Option 2: Local Setup

#### 1. Start MongoDB
```bash
docker run -d --name mongodb-spar -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password123 \
  mongo:latest
```

#### 2. Install Python Dependencies
```bash
cd ml-training
pip install -r requirements.txt
```

#### 3. Add Student Images
Place student images in folders:
```
ml-training/data/student_images/
├── student_001/
│   ├── img1.jpeg
│   ├── img2.jpeg
│   └── img3.jpeg
├── student_002/
│   └── img1.jpeg
```

Each folder name should be the student ID (or roll number).
Add 3-10 images per student for best results.

#### 4. Train the Model
```bash
python train.py
```

#### 5. Test Recognition
```bash
# Test with an image
python inference.py path/to/test_image.jpg

# Or start live camera recognition
python inference.py
```

## Project Structure

```
ml-training/
├── data/
│   └── student_images/     # Training images organized by student ID
├── models/                  # Trained model files
├── train.py                # Training script
├── inference.py            # Recognition/testing script
├── database.py             # MongoDB connection
├── requirements.txt        # Python dependencies
├── .env                    # Environment configuration
└── Dockerfile             # Docker configuration
```

## Configuration

Edit `.env` file to change MongoDB connection:
```env
MONGO_URI=mongodb://admin:password123@localhost:27017/
DB_NAME=spar_db
```

## Troubleshooting

### MongoDB Connection Error
Make sure MongoDB is running:
```bash
docker ps | grep mongodb-spar
```

If not running, start it:
```bash
docker start mongodb-spar
```

### No Face Detected
- Ensure images have clear, front-facing faces
- Good lighting is important
- Face should be clearly visible

### Low Recognition Accuracy
- Add more training images per student (5-10 recommended)
- Use images with different angles and lighting
- Ensure high-quality images

## Model Output

After training, you'll find:
- `models/face_recognition_model.pkl` - Trained model
- `models/metadata.json` - Model metadata

## Database Structure

### Students Collection
```json
{
  "student_id": "student_001",
  "name": "Student Name",
  "email": "student@school.edu",
  "roll_no": "202400000001",
  "face_embedding": [...],
  "image_ids": [...],
  "trained": true,
  "created_at": "2024-01-01T00:00:00Z"
}
```

### GridFS (Images)
Images are stored in GridFS with metadata:
- filename
- student_id
- upload_date
