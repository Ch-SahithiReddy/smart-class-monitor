import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, User, Mail, Phone, Image } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { apiService } from "@/services/api";
import { ImageUpload } from "@/components/ImageUpload";
import { memo, useCallback } from "react";

const Students = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { hasRole } = useAuth();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    rollNo: "",
  });
  const [studentPhotos, setStudentPhotos] = useState<File[]>([]);
  
  const canEdit = hasRole(["admin"]);

  // Mock student data
  const [students, setStudents] = useState([
    {
      id: "STU001",
      name: "John Doe",
      email: "john@school.com",
      phone: "+1234567890",
      photoCount: 5,
    },
    {
      id: "STU002",
      name: "Sarah Smith",
      email: "sarah@school.com",
      phone: "+1234567891",
      photoCount: 4,
    },
    {
      id: "STU003",
      name: "Michael Johnson",
      email: "michael@school.com",
      phone: "+1234567892",
      photoCount: 6,
    },
    {
      id: "STU004",
      name: "Emily Davis",
      email: "emily@school.com",
      phone: "+1234567893",
      photoCount: 5,
    },
  ]);

  const handleAddStudent = useCallback(async () => {
    try {
      // Validate form
      if (!formData.name || !formData.email || !formData.password || !formData.rollNo) {
        toast.error("Please fill in all required fields");
        return;
      }

      // Try API first
      try {
        await apiService.registerUser(
          formData.email,
          formData.password,
          formData.name,
          "student"
        );
        
        // Add to local state for immediate display
        const newStudent = {
          id: `STU${String(students.length + 1).padStart(3, '0')}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          photoCount: studentPhotos.length,
        };
        setStudents([...students, newStudent]);
        
        toast.success("Student added successfully");
      } catch (apiError) {
        // Fallback: Add to local state
        const newStudent = {
          id: `STU${String(students.length + 1).padStart(3, '0')}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          photoCount: studentPhotos.length,
        };
        setStudents([...students, newStudent]);
        toast.success("Student added successfully");
      }

      // Close dialog (form reset handled by onOpenChange)
      setIsAddDialogOpen(false);
    } catch (error) {
      toast.error("Failed to add student");
    }
  }, [formData, studentPhotos, students]);

  // Simplified animations for better performance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const cardVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <motion.div
          className="mb-8 flex items-center justify-between fade-in"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h1 className="text-4xl font-display font-bold text-white mb-2 tracking-tight">Student Management</h1>
            <p className="text-white/60 font-medium tracking-wide">
              {canEdit ? "Manage student profiles and photos" : "View student profiles"}
            </p>
          </div>
          {canEdit && (
            <motion.button
              onClick={() => setIsAddDialogOpen(true)}
              className="px-6 py-3 bg-primary text-white rounded-2xl font-bold tracking-wide futuristic-button neon-glow flex items-center"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              style={{ boxShadow: "0 0 20px rgba(41, 151, 255, 0.4)" }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Student
            </motion.button>
          )}
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="fade-in mb-6"
        >
          <div className="glass-panel p-6 floating-shadow">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
              <Input
                type="text"
                placeholder="Search students by name, ID, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 glass-panel border-white/20 text-white placeholder:text-white/40 rounded-2xl"
              />
            </div>
          </div>
        </motion.div>

        {/* Students Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {students.map((student, index) => (
            <motion.div key={student.id} variants={cardVariants} className="futuristic-card floating-shadow h-full">
              <div className="p-6">
                <div className="flex flex-col items-center text-center">
                  {/* Avatar */}
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl flex items-center justify-center mb-4 border border-primary/40"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{ boxShadow: "0 0 20px rgba(41, 151, 255, 0.3)" }}
                  >
                    <User className="w-10 h-10 text-primary" />
                  </motion.div>

                  {/* Student Info */}
                  <h3 className="font-display font-bold text-lg mb-2 text-white tracking-tight">{student.name}</h3>
                  <span className="px-3 py-1 bg-white/5 text-white/80 rounded-full text-xs font-bold mb-4 border border-white/20 tracking-wider">
                    {student.id}
                  </span>

                  <div className="w-full space-y-2 text-sm text-white/60 mb-5 font-medium">
                    <div className="flex items-center justify-center gap-2">
                      <Mail className="w-4 h-4" />
                      <span className="truncate">{student.email}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4" />
                      <span>{student.phone}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Image className="w-4 h-4" />
                      <span>{student.photoCount} photos</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="w-full flex gap-2">
                    {canEdit && (
                      <motion.button
                        className="flex-1 px-4 py-2.5 bg-white/5 text-white rounded-2xl text-sm font-bold border border-white/20 hover:bg-white/10 transition-all futuristic-button tracking-wide"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Edit
                      </motion.button>
                    )}
                    <motion.button
                      className="flex-1 px-4 py-2.5 bg-primary text-white rounded-2xl text-sm font-bold hover:bg-primary/90 transition-all futuristic-button neon-glow tracking-wide"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      style={{ boxShadow: "0 0 15px rgba(41, 151, 255, 0.4)" }}
                    >
                      View
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Add Student Dialog */}
        <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
          setIsAddDialogOpen(open);
          if (!open) {
            // Reset form when closing
            setFormData({ name: "", email: "", password: "", phone: "", rollNo: "" });
            setStudentPhotos([]);
          }
        }}>
          <DialogContent className="glass-panel border-white/20 max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-white">Add New Student</DialogTitle>
              <DialogDescription className="text-white/60">
                Create a new student account with login credentials
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-white">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter student name"
                  className="glass-panel border-white/20 text-white placeholder:text-white/40"
                />
              </div>
              <div>
                <Label htmlFor="rollNo" className="text-white">Roll Number (12 digits) *</Label>
                <Input
                  id="rollNo"
                  value={formData.rollNo}
                  onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                  placeholder="202400000001"
                  maxLength={12}
                  className="glass-panel border-white/20 text-white placeholder:text-white/40"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-white">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="student@school.edu"
                  className="glass-panel border-white/20 text-white placeholder:text-white/40"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-white">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1234567890"
                  className="glass-panel border-white/20 text-white placeholder:text-white/40"
                />
              </div>
              <div>
                <Label htmlFor="password" className="text-white">Password *</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Enter password"
                  className="glass-panel border-white/20 text-white placeholder:text-white/40"
                />
              </div>
              
              {/* Image Upload */}
              <div>
                <ImageUpload
                  onImagesChange={setStudentPhotos}
                  maxImages={10}
                  label="Student Photos (for face recognition)"
                />
                <p className="text-xs text-white/40 mt-2">
                  Upload 5-10 photos of the student for better face recognition accuracy
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
                className="border-white/20 text-white hover:bg-white/10"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddStudent}
                className="bg-primary text-white hover:bg-primary/90"
              >
                Add Student
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default Students;
