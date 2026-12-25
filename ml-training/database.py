from pymongo import MongoClient
from gridfs import GridFS
import os
from dotenv import load_dotenv
from datetime import datetime

load_dotenv()

class Database:
    def __init__(self):
        # MongoDB connection
        mongo_uri = os.getenv('MONGO_URI', 'mongodb://admin:password123@localhost:27017/')
        db_name = os.getenv('DB_NAME', 'spar_db')
        
        try:
            self.client = MongoClient(mongo_uri, serverSelectionTimeoutMS=5000)
            # Test connection
            self.client.server_info()
            print("✓ Connected to MongoDB successfully")
        except Exception as e:
            print(f"✗ Failed to connect to MongoDB: {e}")
            print("  Make sure MongoDB is running with: docker run -d --name mongodb-spar -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=password123 mongo:latest")
            raise
        
        self.db = self.client[db_name]
        self.students = self.db['students']
        self.fs = GridFS(self.db)  # For storing images
        
    def save_student_image(self, student_id, image_path):
        """Save student image to GridFS"""
        try:
            with open(image_path, 'rb') as img_file:
                image_id = self.fs.put(
                    img_file,
                    filename=os.path.basename(image_path),
                    student_id=student_id,
                    upload_date=datetime.utcnow()
                )
            return image_id
        except Exception as e:
            print(f"Error saving image {image_path}: {e}")
            return None
    
    def save_student_embedding(self, student_id, name, email, roll_no, embedding, image_ids):
        """Save student data with face embedding"""
        student_doc = {
            'student_id': student_id,
            'name': name,
            'email': email,
            'roll_no': roll_no,
            'face_embedding': embedding.tolist(),
            'image_ids': image_ids,
            'trained': True,
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        # Update or insert
        result = self.students.update_one(
            {'student_id': student_id},
            {'$set': student_doc},
            upsert=True
        )
        
        return result.upserted_id or result.modified_count
    
    def get_all_students(self):
        """Get all students with embeddings"""
        return list(self.students.find({'trained': True}))
    
    def get_student_by_id(self, student_id):
        """Get student by ID"""
        return self.students.find_one({'student_id': student_id})
    
    def get_image_by_id(self, image_id):
        """Retrieve image from GridFS"""
        try:
            return self.fs.get(image_id).read()
        except Exception as e:
            print(f"Error retrieving image: {e}")
            return None
    
    def delete_student(self, student_id):
        """Delete student and their images"""
        student = self.students.find_one({'student_id': student_id})
        if student and 'image_ids' in student:
            # Delete images from GridFS
            for image_id in student['image_ids']:
                try:
                    self.fs.delete(image_id)
                except:
                    pass
        
        # Delete student document
        return self.students.delete_one({'student_id': student_id})
    
    def get_stats(self):
        """Get database statistics"""
        return {
            'total_students': self.students.count_documents({'trained': True}),
            'total_images': self.fs._GridFS__files.count_documents({})
        }
