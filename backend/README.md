# SPAR Backend API

FastAPI backend for SPAR (Spoof Prevention and Attendance Recognition)

## Features

- ✅ JWT Authentication
- ✅ Role-based access control (Admin/Teacher/Student)
- ✅ User management (CRUD)
- ✅ Face recognition endpoints
- ✅ Attendance tracking
- ✅ MongoDB integration ready

## Quick Start

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Run Server

```bash
python main.py
```

Or with uvicorn:
```bash
uvicorn main:app --reload --port 8000
```

Server will start at: **http://localhost:8000**

### 3. API Documentation

Once running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Default Users

### Admin
- Email: `admin@school.edu`
- Password: `admin123`
- Role: admin

### Teacher
- Email: `teacher@school.edu`
- Password: `teacher123`
- Role: teacher

### Student
- Email: `student@school.edu`
- Password: `student123`
- Role: student

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register new user (admin only)
- `GET /api/auth/me` - Get current user
- `GET /api/auth/users` - Get all users (admin only)
- `GET /api/auth/users/{id}/role` - Get user role
- `PUT /api/auth/users/{id}/role` - Update user role (admin only)
- `DELETE /api/auth/users/{id}` - Delete user (admin only)

### Face Recognition
- `POST /api/recognition/detect` - Detect face (mock)

### Students
- `GET /api/students` - Get all students

### Attendance
- `GET /api/attendance/today` - Get today's attendance

## Environment Variables

Create `.env` file:
```env
SECRET_KEY=your-secret-key-here
MONGODB_URL=mongodb://admin:password123@localhost:27017/
DATABASE_NAME=spar_db
```

## Testing with Frontend

Update `src/services/api.ts` to use:
```typescript
const API_BASE_URL = "http://localhost:8000/api";
```

## CORS

Configured to allow:
- http://localhost:8080 (Vite default)
- http://localhost:5173 (Vite alternative)

## Tech Stack

- FastAPI - Web framework
- Pydantic - Data validation
- JWT - Authentication
- Passlib - Password hashing
- Uvicorn - ASGI server

## Development

```bash
# Install dev dependencies
pip install -r requirements.txt

# Run with auto-reload
uvicorn main:app --reload

# Run on different port
uvicorn main:app --port 8001
```

## Production

```bash
# Run with multiple workers
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

## Docker (Optional)

```dockerfile
FROM python:3.10-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:
```bash
docker build -t spar-backend .
docker run -p 8000:8000 spar-backend
```
