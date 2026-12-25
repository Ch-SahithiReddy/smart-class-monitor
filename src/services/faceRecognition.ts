// Mock Face Recognition Service
// This simulates face recognition functionality for demo purposes

interface RecognitionResult {
  studentId: string;
  name: string;
  confidence: number;
  timestamp: Date;
  status: 'present' | 'absent' | 'suspicious';
}

interface Student {
  id: string;
  name: string;
  rollNo: string;
  email: string;
  photoUrl?: string;
}

class FaceRecognitionService {
  private mockStudents: Student[] = [
    {
      id: 'STU001',
      name: 'John Doe',
      rollNo: '202400000001',
      email: 'john@school.com',
    },
    {
      id: 'STU002',
      name: 'Sarah Smith',
      rollNo: '202400000002',
      email: 'sarah@school.com',
    },
    {
      id: 'STU003',
      name: 'Michael Johnson',
      rollNo: '202400000003',
      email: 'michael@school.com',
    },
    {
      id: 'STU004',
      name: 'Emily Davis',
      rollNo: '202400000004',
      email: 'emily@school.com',
    },
  ];

  private recognitionHistory: RecognitionResult[] = [];

  /**
   * Simulate face recognition from camera/image
   */
  async recognizeFace(imageData?: string): Promise<RecognitionResult | null> {
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Randomly select a student or return unknown
    const random = Math.random();
    
    if (random > 0.2) {
      // 80% chance of recognizing a student
      const student = this.mockStudents[Math.floor(Math.random() * this.mockStudents.length)];
      const confidence = 85 + Math.random() * 15; // 85-100% confidence
      
      const result: RecognitionResult = {
        studentId: student.id,
        name: student.name,
        confidence: Math.round(confidence * 100) / 100,
        timestamp: new Date(),
        status: confidence > 90 ? 'present' : 'suspicious',
      };

      this.recognitionHistory.push(result);
      return result;
    }

    return null; // Unknown face
  }

  /**
   * Get all registered students
   */
  getRegisteredStudents(): Student[] {
    return this.mockStudents;
  }

  /**
   * Add a new student
   */
  addStudent(student: Student): void {
    this.mockStudents.push(student);
  }

  /**
   * Get recognition history
   */
  getRecognitionHistory(): RecognitionResult[] {
    return this.recognitionHistory;
  }

  /**
   * Simulate continuous monitoring
   */
  async startMonitoring(callback: (result: RecognitionResult | null) => void): Promise<() => void> {
    const interval = setInterval(async () => {
      const result = await this.recognizeFace();
      callback(result);
    }, 3000); // Check every 3 seconds

    // Return stop function
    return () => clearInterval(interval);
  }

  /**
   * Get attendance summary for today
   */
  getTodayAttendance(): { present: number; absent: number; suspicious: number } {
    const today = new Date().toDateString();
    const todayRecords = this.recognitionHistory.filter(
      r => r.timestamp.toDateString() === today
    );

    const uniqueStudents = new Set(todayRecords.map(r => r.studentId));
    
    return {
      present: uniqueStudents.size,
      absent: this.mockStudents.length - uniqueStudents.size,
      suspicious: todayRecords.filter(r => r.status === 'suspicious').length,
    };
  }

  /**
   * Generate mock attendance data for a student
   */
  getStudentAttendance(studentId: string, days: number = 30): Array<{
    date: Date;
    status: 'present' | 'absent' | 'late';
    checkIn?: string;
    checkOut?: string;
  }> {
    const attendance = [];
    const today = new Date();

    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      // Skip weekends
      if (date.getDay() === 0 || date.getDay() === 6) continue;

      const random = Math.random();
      let status: 'present' | 'absent' | 'late';
      let checkIn: string | undefined;
      let checkOut: string | undefined;

      if (random > 0.15) {
        // 85% present
        status = random > 0.25 ? 'present' : 'late';
        checkIn = status === 'present' ? '09:00 AM' : '09:15 AM';
        checkOut = '05:00 PM';
      } else {
        // 15% absent
        status = 'absent';
      }

      attendance.push({ date, status, checkIn, checkOut });
    }

    return attendance.reverse();
  }
}

export const faceRecognitionService = new FaceRecognitionService();
export type { RecognitionResult, Student };
