# Smart Class Monitor

A real-time classroom attendance and monitoring system built with a Python ML face-recognition pipeline, a JWT-authenticated FastAPI backend, and a React + TypeScript dashboard.

## What's Inside
- **`ml-training/`** — Training (`train.py`) and live recognition (`inference.py`) built on `face_recognition` and OpenCV (`cv2`), matching webcam frames against stored student face encodings with configurable distance tolerance.
- **`backend/`** — FastAPI REST service (`SPAR API`) with JWT authentication (`python-jose`), session tracking, and attendance persistence.
- **`src/`** — Frontend dashboard built with React, TypeScript, Vite, Tailwind CSS, and `shadcn-ui`.
- **Docker** — Container definitions (`Dockerfile`, `docker-compose.yml`) for running the stack consistently across machines.

## Setup
Environment variables are kept out of version control. Before running locally, create `backend/.env` and `ml-training/.env` with your local `SECRET_KEY` and database configuration.

```bash
# Frontend
npm install
npm run dev

# Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

To train the face-encoding model before running inference:
```bash
cd ml-training
pip install -r requirements.txt
python train.py
```

## License
All rights reserved. See [`LICENSE`](./LICENSE).
