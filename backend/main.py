from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime, timedelta
from jose import jwt
import hashlib
import os

# Initialize FastAPI app
app = FastAPI(title="SPAR API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

security = HTTPBearer()

# Simple password hashing (for demo - use bcrypt in production)
def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return hash_password(plain_password) == hashed_password

def get_password_hash(password: str) -> str:
    return hash_password(password)

# Models
class UserRole(str):
    ADMIN = "admin"
    TEACHER = "teacher"
    STUDENT = "student"

class User(BaseModel):
    id: str
    email: EmailStr
    name: str
    role: str
    phone: Optional[str] = None
    rollNo: Optional[str] = None

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str
    role: str
    phone: Optional[str] = None
    rollNo: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: User

# Mock database
mock_users = {
    "admin@school.edu": {
        "id": "1",
        "email": "admin@school.edu",
        "name": "Admin User",
        "password": hash_password("admin123"),
        "role": "admin",
        "phone": "+1234567890",
        "created_at": datetime.now().isoformat()
    },
    "teacher@school.edu": {
        "id": "2",
        "email": "teacher@school.edu",
        "name": "John Smith",
        "password": hash_password("teacher123"),
        "role": "teacher",
        "phone": "+1234567891",
        "created_at": datetime.now().isoformat()
    },
    "student@school.edu": {
        "id": "3",
        "email": "student@school.edu",
        "name": "Jane Doe",
        "password": hash_password("student123"),
        "role": "student",
        "phone": "+1234567892",
        "rollNo": "202400000001",
        "created_at": datetime.now().isoformat()
    }
}

# Helper functions for JWT

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def decode_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    payload = decode_token(token)
    email = payload.get("sub")
    if email is None or email not in mock_users:
        raise HTTPException(status_code=401, detail="Invalid authentication")
    return mock_users[email]

# Routes
@app.get("/")
async def root():
    return {
        "message": "SPAR API - Spoof Prevention and Attendance Recognition",
        "version": "1.0.0",
        "status": "running"
    }

@app.post("/api/auth/login")
async def login(user_login: UserLogin):
    user = mock_users.get(user_login.email)
    
    if not user or not verify_password(user_login.password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    access_token = create_access_token(data={"sub": user["email"], "role": user["role"]})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user["id"],
            "email": user["email"],
            "name": user["name"],
            "role": user["role"],
            "phone": user.get("phone"),
            "rollNo": user.get("rollNo")
        }
    }

@app.post("/api/auth/register")
async def register(user_create: UserCreate, current_user: dict = Depends(get_current_user)):
    # Only admin can register new users
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    if user_create.email in mock_users:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_id = str(len(mock_users) + 1)
    mock_users[user_create.email] = {
        "id": user_id,
        "email": user_create.email,
        "name": user_create.name,
        "password": get_password_hash(user_create.password),
        "role": user_create.role,
        "phone": user_create.phone,
        "rollNo": user_create.rollNo,
        "created_at": datetime.now().isoformat()
    }
    
    return {"message": "User created successfully", "id": user_id}

@app.get("/api/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    return User(
        id=current_user["id"],
        email=current_user["email"],
        name=current_user["name"],
        role=current_user["role"],
        phone=current_user.get("phone"),
        rollNo=current_user.get("rollNo")
    )

@app.get("/api/auth/users")
async def get_all_users(current_user: dict = Depends(get_current_user)):
    # Only admin can view all users
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    users = []
    for email, user_data in mock_users.items():
        users.append({
            "id": user_data["id"],
            "email": user_data["email"],
            "name": user_data["name"],
            "role": user_data["role"],
            "created_at": user_data.get("created_at")
        })
    return users

@app.get("/api/auth/users/{user_id}/role")
async def get_user_role(user_id: str, current_user: dict = Depends(get_current_user)):
    for user_data in mock_users.values():
        if user_data["id"] == user_id:
            return {"user_id": user_id, "role": user_data["role"]}
    raise HTTPException(status_code=404, detail="User not found")

@app.put("/api/auth/users/{user_id}/role")
async def update_user_role(user_id: str, role_data: dict, current_user: dict = Depends(get_current_user)):
    # Only admin can update roles
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    for email, user_data in mock_users.items():
        if user_data["id"] == user_id:
            user_data["role"] = role_data["role"]
            return {"message": "Role updated successfully"}
    
    raise HTTPException(status_code=404, detail="User not found")

@app.delete("/api/auth/users/{user_id}")
async def delete_user(user_id: str, current_user: dict = Depends(get_current_user)):
    # Only admin can delete users
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    for email, user_data in list(mock_users.items()):
        if user_data["id"] == user_id:
            del mock_users[email]
            return {"message": "User deleted successfully"}
    
    raise HTTPException(status_code=404, detail="User not found")

# Face Recognition endpoints
@app.post("/api/recognition/detect")
async def detect_face(current_user: dict = Depends(get_current_user)):
    """Simulate face detection"""
    import random
    
    # Mock detection result
    detected = random.random() > 0.2
    
    if detected:
        students = ["STU001", "STU002", "STU003", "STU004"]
        student_id = random.choice(students)
        confidence = 85 + random.random() * 15
        
        return {
            "detected": True,
            "student_id": student_id,
            "confidence": round(confidence, 2),
            "timestamp": datetime.now().isoformat(),
            "status": "present" if confidence > 90 else "suspicious"
        }
    
    return {"detected": False, "message": "No face detected"}

@app.get("/api/students")
async def get_students(current_user: dict = Depends(get_current_user)):
    """Get all students"""
    students = [
        {
            "id": "STU001",
            "name": "John Doe",
            "email": "john@school.com",
            "phone": "+1234567890",
            "rollNo": "202400000001",
            "photoCount": 5
        },
        {
            "id": "STU002",
            "name": "Sarah Smith",
            "email": "sarah@school.com",
            "phone": "+1234567891",
            "rollNo": "202400000002",
            "photoCount": 4
        },
        {
            "id": "STU003",
            "name": "Michael Johnson",
            "email": "michael@school.com",
            "phone": "+1234567892",
            "rollNo": "202400000003",
            "photoCount": 6
        },
        {
            "id": "STU004",
            "name": "Emily Davis",
            "email": "emily@school.com",
            "phone": "+1234567893",
            "rollNo": "202400000004",
            "photoCount": 5
        }
    ]
    return students

@app.get("/api/attendance/today")
async def get_today_attendance(current_user: dict = Depends(get_current_user)):
    """Get today's attendance summary"""
    return {
        "date": datetime.now().date().isoformat(),
        "present": 24,
        "absent": 3,
        "suspicious": 3,
        "total": 30
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
