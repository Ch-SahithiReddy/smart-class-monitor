import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, TrendingUp } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";

const MyAttendance = () => {
  const { user } = useAuth();

  // Mock attendance data for the student
  const attendanceRecords = [
    {
      date: "2024-01-20",
      entry_time: "09:00 AM",
      exit_time: "11:30 AM",
      duration: "2h 30m",
      status: "present",
    },
    {
      date: "2024-01-19",
      entry_time: "09:05 AM",
      exit_time: "11:35 AM",
      duration: "2h 30m",
      status: "present",
    },
    {
      date: "2024-01-18",
      entry_time: "09:15 AM",
      exit_time: "11:20 AM",
      duration: "2h 5m",
      status: "late",
    },
    {
      date: "2024-01-17",
      entry_time: "-",
      exit_time: "-",
      duration: "-",
      status: "absent",
    },
  ];

  const stats = {
    totalClasses: 20,
    attended: 18,
    attendanceRate: 90,
    avgDuration: "2h 25m",
  };
  
  // Count-up animations
  const attendanceRate = useCountUp({ end: stats.attendanceRate, duration: 2000 });
  const totalClassesCount = useCountUp({ end: stats.totalClasses, duration: 2000 });
  const attendedCount = useCountUp({ end: stats.attended, duration: 2000 });

  return (
    <DashboardLayout>
      <div className="p-8">
        <motion.div
          className="mb-8 fade-in"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-display font-bold text-white mb-2 tracking-tight">My Attendance</h1>
          <p className="text-white/60 font-medium tracking-wide">
            {user?.name} ({user?.studentId})
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <motion.div
            className="futuristic-card floating-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="p-6">
              <p className="text-sm font-medium text-white/60 mb-3 tracking-wide">Attendance Rate</p>
              <div className="text-4xl font-display font-bold text-success count-up" style={{ textShadow: "0 0 20px rgba(0, 255, 179, 0.5)" }}>
                {attendanceRate}%
              </div>
              <p className="text-xs text-white/50 mt-2 font-medium">
                {stats.attended} of {stats.totalClasses} classes
              </p>
            </div>
          </motion.div>

          <motion.div
            className="futuristic-card floating-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="p-6">
              <p className="text-sm font-medium text-white/60 mb-3 tracking-wide">Total Classes</p>
              <div className="text-4xl font-display font-bold text-primary count-up" style={{ textShadow: "0 0 20px rgba(41, 151, 255, 0.5)" }}>
                {totalClassesCount}
              </div>
              <p className="text-xs text-white/50 mt-2 font-medium">This semester</p>
            </div>
          </motion.div>

          <motion.div
            className="futuristic-card floating-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="p-6">
              <p className="text-sm font-medium text-white/60 mb-3 tracking-wide">Classes Attended</p>
              <div className="text-4xl font-display font-bold text-success count-up" style={{ textShadow: "0 0 20px rgba(0, 255, 179, 0.5)" }}>
                {attendedCount}
              </div>
              <p className="text-xs text-white/50 mt-2 font-medium">Present</p>
            </div>
          </motion.div>

          <motion.div
            className="futuristic-card floating-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="p-6">
              <p className="text-sm font-medium text-white/60 mb-3 tracking-wide">Avg Duration</p>
              <div className="text-4xl font-display font-bold text-secondary count-up" style={{ textShadow: "0 0 20px rgba(162, 89, 255, 0.5)" }}>
                {stats.avgDuration}
              </div>
              <p className="text-xs text-white/50 mt-2 font-medium">Per class</p>
            </div>
          </motion.div>
        </div>

        {/* Attendance Records */}
        <motion.div
          className="futuristic-card floating-shadow fade-in"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="p-6 border-b border-white/10">
            <h3 className="text-lg font-display font-semibold text-white tracking-tight">Attendance History</h3>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {attendanceRecords.map((record, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between p-4 glass-panel rounded-2xl hover-lift"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 min-w-[120px]">
                      <Calendar className="w-4 h-4 text-white/40" />
                      <span className="font-bold text-white tracking-wide">{record.date}</span>
                    </div>
                    
                    {record.status === "present" || record.status === "late" ? (
                      <div className="flex items-center gap-4 text-sm text-white/60 font-medium">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>In: {record.entry_time}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>Out: {record.exit_time}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          <span>{record.duration}</span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm text-white/50 font-medium">No attendance recorded</span>
                    )}
                  </div>

                  <span
                    className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider ${
                      record.status === "present"
                        ? "badge-present"
                        : record.status === "late"
                        ? "badge-late"
                        : "badge-absent"
                    }`}
                  >
                    {record.status.toUpperCase()}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default MyAttendance;
