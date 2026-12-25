import face_recognition
import pickle
import cv2
import numpy as np
from database import Database
from pathlib import Path

class FaceRecognizer:
    def __init__(self, model_path='models/face_recognition_model.pkl'):
        """Initialize face recognizer with trained model"""
        try:
            with open(model_path, 'rb') as f:
                model_data = pickle.load(f)
            
            self.known_encodings = model_data['encodings']
            self.known_names = model_data['names']
            self.known_student_ids = model_data['student_ids']
            self.db = Database()
            
            print(f"✓ Model loaded successfully")
            print(f"  Total students in model: {len(self.known_student_ids)}")
        except FileNotFoundError:
            print(f"✗ Model file not found: {model_path}")
            print("  Please run train.py first to create the model")
            raise
        except Exception as e:
            print(f"✗ Error loading model: {e}")
            raise
    
    def recognize_face(self, image_path, tolerance=0.6):
        """Recognize face in image"""
        if not Path(image_path).exists():
            return None, f"Image not found: {image_path}"
        
        try:
            # Load image
            image = face_recognition.load_image_file(image_path)
            
            # Get face encodings
            face_encodings = face_recognition.face_encodings(image)
            
            if len(face_encodings) == 0:
                return None, "No face detected in image"
            
            face_encoding = face_encodings[0]
            
            # Compare with known faces
            matches = face_recognition.compare_faces(
                self.known_encodings,
                face_encoding,
                tolerance=tolerance
            )
            
            face_distances = face_recognition.face_distance(
                self.known_encodings,
                face_encoding
            )
            
            if True in matches:
                best_match_index = face_distances.argmin()
                if matches[best_match_index]:
                    student_id = self.known_student_ids[best_match_index]
                    confidence = (1 - face_distances[best_match_index]) * 100
                    
                    # Get student details from database
                    student = self.db.get_student_by_id(student_id)
                    
                    result = {
                        'student_id': student_id,
                        'name': student.get('name', 'Unknown'),
                        'email': student.get('email', ''),
                        'roll_no': student.get('roll_no', ''),
                        'confidence': confidence
                    }
                    
                    return result, f"Match found with {confidence:.2f}% confidence"
            
            return None, "Unknown person - no match found"
            
        except Exception as e:
            return None, f"Error processing image: {str(e)}"
    
    def recognize_face_live(self, camera_index=0):
        """Recognize faces from live camera feed"""
        video_capture = cv2.VideoCapture(camera_index)
        
        print("\n✓ Starting live face recognition")
        print("  Press 'q' to quit\n")
        
        while True:
            ret, frame = video_capture.read()
            if not ret:
                break
            
            # Convert BGR to RGB
            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            
            # Find faces
            face_locations = face_recognition.face_locations(rgb_frame)
            face_encodings = face_recognition.face_encodings(rgb_frame, face_locations)
            
            # Process each face
            for (top, right, bottom, left), face_encoding in zip(face_locations, face_encodings):
                matches = face_recognition.compare_faces(self.known_encodings, face_encoding, tolerance=0.6)
                name = "Unknown"
                confidence = 0
                
                face_distances = face_recognition.face_distance(self.known_encodings, face_encoding)
                
                if len(face_distances) > 0:
                    best_match_index = np.argmin(face_distances)
                    if matches[best_match_index]:
                        name = self.known_names[best_match_index]
                        confidence = (1 - face_distances[best_match_index]) * 100
                
                # Draw rectangle
                color = (0, 255, 0) if name != "Unknown" else (0, 0, 255)
                cv2.rectangle(frame, (left, top), (right, bottom), color, 2)
                
                # Draw label
                label = f"{name} ({confidence:.1f}%)" if name != "Unknown" else "Unknown"
                cv2.rectangle(frame, (left, bottom - 35), (right, bottom), color, cv2.FILLED)
                cv2.putText(frame, label, (left + 6, bottom - 6), cv2.FONT_HERSHEY_DUPLEX, 0.6, (255, 255, 255), 1)
            
            # Display
            cv2.imshow('SPAR Face Recognition', frame)
            
            if cv2.waitKey(1) & 0xFF == ord('q'):
                break
        
        video_capture.release()
        cv2.destroyAllWindows()

def test_recognition(image_path):
    """Test face recognition on a single image"""
    print("\n" + "="*60)
    print("🔍 SPAR Face Recognition Test")
    print("="*60)
    
    try:
        recognizer = FaceRecognizer()
        result, message = recognizer.recognize_face(image_path)
        
        print(f"\nImage: {image_path}")
        print("-" * 60)
        
        if result:
            print(f"✓ Recognition Successful!")
            print(f"  Student ID: {result['student_id']}")
            print(f"  Name: {result['name']}")
            print(f"  Email: {result['email']}")
            print(f"  Roll No: {result['roll_no']}")
            print(f"  Confidence: {result['confidence']:.2f}%")
        else:
            print(f"✗ {message}")
        
        print("="*60 + "\n")
        
    except Exception as e:
        print(f"\n✗ Test failed: {e}\n")

if __name__ == "__main__":
    import sys
    
    if len(sys.argv) > 1:
        # Test with provided image
        test_recognition(sys.argv[1])
    else:
        # Start live recognition
        try:
            recognizer = FaceRecognizer()
            recognizer.recognize_face_live()
        except KeyboardInterrupt:
            print("\n\n✗ Live recognition stopped by user")
