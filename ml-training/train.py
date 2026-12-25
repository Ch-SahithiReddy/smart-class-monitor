import face_recognition
import cv2
import numpy as np
import os
from pathlib import Path
from database import Database
import pickle
import json

class FaceRecognitionTrainer:
    def __init__(self):
        self.db = Database()
        self.known_encodings = []
        self.known_names = []
        self.known_student_ids = []
        
    def load_images_from_folder(self, data_folder='data/student_images'):
        """Load images from folder structure"""
        data_path = Path(data_folder)
        
        if not data_path.exists():
            print(f"✗ Error: {data_folder} does not exist!")
            print(f"  Creating folder structure...")
            data_path.mkdir(parents=True, exist_ok=True)
            print(f"  Please add student images to: {data_path}")
            return
        
        print("\n" + "="*60)
        print("Loading images from folders...")
        print("="*60)
        
        student_folders = [f for f in data_path.iterdir() if f.is_dir()]
        
        if not student_folders:
            print(f"✗ No student folders found in {data_folder}")
            print(f"  Please create folders like: {data_folder}/student_001/")
            return
        
        for student_folder in student_folders:
            student_id = student_folder.name
            print(f"\n📁 Processing student: {student_id}")
            print("-" * 60)
            
            image_ids = []
            student_encodings = []
            
            # Get all image files
            image_files = list(student_folder.glob('*.jpg')) + \
                         list(student_folder.glob('*.jpeg')) + \
                         list(student_folder.glob('*.png'))
            
            if not image_files:
                print(f"  ⚠ No images found for {student_id}")
                continue
            
            # Process each image for this student
            for img_file in image_files:
                try:
                    print(f"  Processing: {img_file.name}...", end=" ")
                    
                    # Load image
                    image = face_recognition.load_image_file(str(img_file))
                    
                    # Get face encodings
                    encodings = face_recognition.face_encodings(image)
                    
                    if len(encodings) > 0:
                        encoding = encodings[0]
                        student_encodings.append(encoding)
                        
                        # Save image to MongoDB
                        image_id = self.db.save_student_image(
                            student_id,
                            str(img_file)
                        )
                        
                        if image_id:
                            image_ids.append(image_id)
                            print("✓")
                        else:
                            print("✗ (Failed to save)")
                    else:
                        print("✗ (No face detected)")
                        
                except Exception as e:
                    print(f"✗ (Error: {str(e)[:50]})")
            
            # Calculate average encoding for this student
            if student_encodings:
                avg_encoding = np.mean(student_encodings, axis=0)
                
                # Save to database
                self.db.save_student_embedding(
                    student_id=student_id,
                    name=f"Student {student_id}",
                    email=f"{student_id}@school.edu",
                    roll_no=student_id,
                    embedding=avg_encoding,
                    image_ids=image_ids
                )
                
                self.known_encodings.append(avg_encoding)
                self.known_names.append(f"Student {student_id}")
                self.known_student_ids.append(student_id)
                
                print(f"  ✓ Successfully trained with {len(student_encodings)} images")
            else:
                print(f"  ✗ No valid encodings found for {student_id}")
    
    def save_model(self, model_path='models/face_recognition_model.pkl'):
        """Save trained model to file"""
        os.makedirs('models', exist_ok=True)
        
        model_data = {
            'encodings': self.known_encodings,
            'names': self.known_names,
            'student_ids': self.known_student_ids
        }
        
        with open(model_path, 'wb') as f:
            pickle.dump(model_data, f)
        
        print(f"\n✓ Model saved to {model_path}")
        
        # Save metadata
        metadata = {
            'total_students': len(self.known_student_ids),
            'student_ids': self.known_student_ids,
            'model_path': model_path
        }
        
        with open('models/metadata.json', 'w') as f:
            json.dump(metadata, f, indent=2)
    
    def train(self):
        """Main training function"""
        print("\n" + "="*60)
        print("🎓 SPAR Face Recognition Training System")
        print("="*60)
        
        # Load images and train
        self.load_images_from_folder()
        
        if not self.known_student_ids:
            print("\n✗ No students were trained!")
            print("  Please add student images to data/student_images/")
            return
        
        # Save model
        self.save_model()
        
        # Get stats
        stats = self.db.get_stats()
        
        print("\n" + "="*60)
        print("✓ Training Complete!")
        print("="*60)
        print(f"  Total students trained: {len(self.known_student_ids)}")
        print(f"  Total images in database: {stats['total_images']}")
        print(f"  Student IDs: {', '.join(self.known_student_ids)}")
        print("="*60 + "\n")

if __name__ == "__main__":
    try:
        trainer = FaceRecognitionTrainer()
        trainer.train()
    except KeyboardInterrupt:
        print("\n\n✗ Training interrupted by user")
    except Exception as e:
        print(f"\n✗ Training failed: {e}")
        import traceback
        traceback.print_exc()
