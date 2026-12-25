# Smart Class Monitor (SPAR — Attendance & Recognition Platform)

Manual attendance in large classrooms is slow, disruptive, and prone to proxy entries. **Smart Class Monitor** is an end-to-end computer vision and full-stack ML system that automates student identification from live webcam feeds and exposes role-based attendance tracking, analytics, and suspicious-event monitoring through a web dashboard.

---

## System Architecture

```text
Student Enrollment Photos                   Live Webcam Stream (OpenCV)
          │                                              │
          ▼                                              ▼
  Face Detection + 128-D                    Face Localization + 128-D
  Metric Embeddings (train.py)              Frame Embeddings (inference.py)
          │                                              │
          ▼                                              ▼
  Per-Student Centroid Embedding ────────► Euclidean Distance Matching
  (Mean Vector → MongoDB + .pkl)           (tolerance = 0.6, confidence %)
                                                         │
                                                         ▼
                                           FastAPI (JWT RBAC) ◄──► React + TS Dashboard
```

---

## Machine Learning & Computer Vision Pipeline (`ml-training/`)

- **128-Dimensional Deep Face Embeddings (`train.py`):** Processes multi-image student folders using `face_recognition` (built on dlib's ResNet metric-learning model) to project each detected face into a 128-D vector space where faces of the same person cluster closely.
- **Centroid Averaging for Robustness:** Rather than matching against a single brittle photo, the trainer computes each student's mean embedding (`np.mean`) across multiple training captures—improving invariance to head angle, expression, and lighting shifts—before storing records in MongoDB and exporting a fast-loading model artifact.
- **Real-Time Euclidean Distance Inference (`inference.py`):** Captures BGR frames from OpenCV (`cv2.VideoCapture`), converts to RGB, extracts live face embeddings, and computes pairwise Euclidean distances (`face_distance`) against enrolled centroids. Matches within the configurable distance threshold (`tolerance = 0.6`) are scored as `(1 - distance) × 100%` confidence and rendered live with green/red bounding boxes to flag recognized vs. unknown individuals.

---

## Full-Stack Application & Security

- **Backend (`backend/main.py`):** FastAPI service (`SPAR API`) implementing `HS256` JWT authentication (`python-jose`), role-based access control (`Admin`, `Teacher`, `Student`), user lifecycle endpoints, and attendance summary routes.
- **Frontend (`src/`):** Responsive **React + TypeScript + Vite** dashboard styled with Tailwind CSS and `shadcn-ui`, featuring live webcam monitoring (`WebcamFeed`), student enrollment/upload views, attendance analytics (`Recharts`), suspicious-entry review, and user management.
- **Containerization:** Includes `Dockerfile` and `docker-compose.yml` definitions for reproducible local deployment across services.

---

## Setup & Running Locally

Environment files (`backend/.env`, `ml-training/.env`) and student training images are excluded from version control for security and privacy. Create local `.env` files with your `SECRET_KEY` and MongoDB connection string before running.

```bash
# 1. Train face-embedding centroids from your local student image folders
cd ml-training
pip install -r requirements.txt
python train.py

# Run live webcam recognition
python inference.py
```

```bash
# 2. Start the FastAPI backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

# 3. Start the React + TypeScript dashboard (from repo root)
npm install
npm run dev
```

## Technologies
`Python` · `OpenCV` · `face_recognition (dlib ResNet)` · `NumPy` · `FastAPI` · `JWT` · `MongoDB` · `React` · `TypeScript` · `Tailwind CSS` · `Docker`

## License
All rights reserved. See [`LICENSE`](./LICENSE).
