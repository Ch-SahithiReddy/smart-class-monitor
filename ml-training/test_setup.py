"""
Test script to verify ML training setup
"""
import sys
import os
from pathlib import Path

def test_imports():
    """Test if all required packages are installed"""
    print("\n" + "="*60)
    print("Testing Python Package Imports")
    print("="*60)
    
    packages = [
        ('pymongo', 'PyMongo'),
        ('cv2', 'OpenCV'),
        ('face_recognition', 'Face Recognition'),
        ('numpy', 'NumPy'),
        ('PIL', 'Pillow'),
        ('sklearn', 'Scikit-learn'),
        ('dotenv', 'Python-dotenv'),
    ]
    
    all_ok = True
    for module, name in packages:
        try:
            __import__(module)
            print(f"  ✓ {name}")
        except ImportError:
            print(f"  ✗ {name} - NOT INSTALLED")
            all_ok = False
    
    return all_ok

def test_folders():
    """Test if folder structure exists"""
    print("\n" + "="*60)
    print("Testing Folder Structure")
    print("="*60)
    
    folders = [
        'data/student_images',
        'models',
    ]
    
    all_ok = True
    for folder in folders:
        if Path(folder).exists():
            print(f"  ✓ {folder}")
        else:
            print(f"  ✗ {folder} - MISSING")
            all_ok = False
    
    return all_ok

def test_images():
    """Test if training images exist"""
    print("\n" + "="*60)
    print("Testing Training Images")
    print("="*60)
    
    data_path = Path('data/student_images')
    
    if not data_path.exists():
        print("  ✗ No student_images folder")
        return False
    
    student_folders = [f for f in data_path.iterdir() if f.is_dir()]
    
    if not student_folders:
        print("  ✗ No student folders found")
        print("  Add images to: data/student_images/student_XXX/")
        return False
    
    total_images = 0
    for folder in student_folders:
        images = list(folder.glob('*.jpg')) + list(folder.glob('*.jpeg')) + list(folder.glob('*.png'))
        print(f"  ✓ {folder.name}: {len(images)} images")
        total_images += len(images)
    
    print(f"\n  Total: {len(student_folders)} students, {total_images} images")
    return total_images > 0

def test_mongodb():
    """Test MongoDB connection"""
    print("\n" + "="*60)
    print("Testing MongoDB Connection")
    print("="*60)
    
    try:
        from pymongo import MongoClient
        from dotenv import load_dotenv
        
        load_dotenv()
        mongo_uri = os.getenv('MONGO_URI', 'mongodb://admin:password123@localhost:27017/')
        
        client = MongoClient(mongo_uri, serverSelectionTimeoutMS=3000)
        client.server_info()
        
        print(f"  ✓ Connected to MongoDB")
        print(f"  URI: {mongo_uri}")
        
        # Test database
        db = client['spar_db']
        print(f"  ✓ Database: spar_db")
        
        return True
        
    except Exception as e:
        print(f"  ✗ MongoDB connection failed: {e}")
        print("\n  To start MongoDB:")
        print("  docker run -d --name mongodb-spar -p 27017:27017 \\")
        print("    -e MONGO_INITDB_ROOT_USERNAME=admin \\")
        print("    -e MONGO_INITDB_ROOT_PASSWORD=password123 \\")
        print("    mongo:latest")
        return False

def test_env_file():
    """Test if .env file exists"""
    print("\n" + "="*60)
    print("Testing Configuration")
    print("="*60)
    
    if Path('.env').exists():
        print("  ✓ .env file exists")
        
        from dotenv import load_dotenv
        load_dotenv()
        
        mongo_uri = os.getenv('MONGO_URI', 'Not set')
        db_name = os.getenv('DB_NAME', 'Not set')
        
        print(f"  MONGO_URI: {mongo_uri}")
        print(f"  DB_NAME: {db_name}")
        return True
    else:
        print("  ✗ .env file missing")
        return False

def main():
    """Run all tests"""
    print("\n" + "="*60)
    print("🧪 SPAR ML Training Setup Test")
    print("="*60)
    
    results = {
        'Packages': test_imports(),
        'Folders': test_folders(),
        'Images': test_images(),
        'Config': test_env_file(),
        'MongoDB': test_mongodb(),
    }
    
    print("\n" + "="*60)
    print("Test Summary")
    print("="*60)
    
    for test, passed in results.items():
        status = "✓ PASS" if passed else "✗ FAIL"
        print(f"  {status}: {test}")
    
    all_passed = all(results.values())
    
    print("\n" + "="*60)
    if all_passed:
        print("✓ All tests passed! Ready to train.")
        print("\nRun: python train.py")
    else:
        print("✗ Some tests failed. Please fix the issues above.")
        print("\nSee RUN_TRAINING.md for detailed instructions.")
    print("="*60 + "\n")
    
    return 0 if all_passed else 1

if __name__ == "__main__":
    sys.exit(main())
