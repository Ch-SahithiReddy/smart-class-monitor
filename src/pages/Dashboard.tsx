import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Square, Save, Camera, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import LiquidEther from "@/components/LiquidEther";
import { useCountUp } from "@/hooks/useCountUp";
import { WebcamFeed } from "@/components/WebcamFeed";

const Dashboard = () => {
  const [isMonitoring, setIsMonitoring] = useState(false);
  
  // Count-up animations for stats
  const presentCount = useCountUp({ end: 24, duration: 2000 });
  const suspiciousCount = useCountUp({ end: 3, duration: 2000, start: 0 });
  const totalCount = useCountUp({ end: 30, duration: 2000, start: 0 });

  const handleStartMonitoring = () => {
    setIsMonitoring(true);
    toast.success("Monitoring started");
  };

  const handleStopMonitoring = () => {
    setIsMonitoring(false);
    toast.info("Monitoring stopped");
  };

  const handleSaveReport = () => {
    toast.success("Attendance report saved");
  };

  // Simplified animations for better performance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const cardVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const alertVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <DashboardLayout>
      <div className="p-8 relative">
        {/* Simplified Background - Better Performance */}
        <div 
          className="fixed inset-0 pointer-events-none"
          style={{ 
            zIndex: -1,
            background: "linear-gradient(180deg, #0D0D0D 0%, #1A1A1A 100%)",
          }}
        />

        {/* Content with higher z-index */}
        <div className="relative" style={{ zIndex: 1 }}>
          <motion.div
            className="mb-8 fade-in"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-display font-bold text-white mb-2 tracking-tight">Live Monitoring</h1>
            <p className="text-white/60 font-medium tracking-wide">Real-time classroom attendance tracking</p>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
          <motion.div variants={cardVariants} className="futuristic-card floating-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white/60 mb-2 tracking-wide">Present</p>
                  <motion.p
                    className="text-4xl font-display font-bold text-success count-up"
                    style={{ textShadow: "0 0 20px rgba(0, 255, 179, 0.5)" }}
                  >
                    {presentCount}
                  </motion.p>
                </div>
                <motion.div
                  className="w-14 h-14 bg-success/20 rounded-2xl flex items-center justify-center border border-success/40"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  style={{ boxShadow: "0 0 20px rgba(0, 255, 179, 0.3)" }}
                >
                  <CheckCircle2 className="w-7 h-7 text-success" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={cardVariants} className="futuristic-card floating-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white/60 mb-2 tracking-wide">Suspicious</p>
                  <motion.p
                    className="text-4xl font-display font-bold text-warning count-up"
                    style={{ textShadow: "0 0 20px rgba(255, 176, 32, 0.5)" }}
                  >
                    {suspiciousCount}
                  </motion.p>
                </div>
                <motion.div
                  className="w-14 h-14 bg-warning/20 rounded-2xl flex items-center justify-center border border-warning/40"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  style={{ boxShadow: "0 0 20px rgba(255, 176, 32, 0.3)" }}
                >
                  <AlertTriangle className="w-7 h-7 text-warning" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={cardVariants} className="futuristic-card floating-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white/60 mb-2 tracking-wide">Total</p>
                  <motion.p
                    className="text-4xl font-display font-bold text-primary count-up"
                    style={{ textShadow: "0 0 20px rgba(41, 151, 255, 0.5)" }}
                  >
                    {totalCount}
                  </motion.p>
                </div>
                <motion.div
                  className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/40"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  style={{ boxShadow: "0 0 20px rgba(41, 151, 255, 0.3)" }}
                >
                  <Camera className="w-7 h-7 text-primary" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Camera Feed */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="futuristic-card floating-shadow">
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-display font-semibold text-white flex items-center gap-2 tracking-tight">
                    <Camera className="w-5 h-5 text-primary" />
                    Camera Feed
                  </h3>
                  <motion.div
                    animate={isMonitoring ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ repeat: isMonitoring ? Infinity : 0, duration: 2 }}
                  >
                    <span
                      className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider ${
                        isMonitoring
                          ? "badge-present"
                          : "bg-white/10 text-white/60 border border-white/20"
                      }`}
                    >
                      {isMonitoring ? "LIVE" : "STOPPED"}
                    </span>
                  </motion.div>
                </div>
              </div>
              <div className="p-6">
                <WebcamFeed
                  isActive={isMonitoring}
                  onFaceDetected={(face) => {
                    console.log("Face detected:", face);
                    toast.success(`${face.name} detected (${face.confidence.toFixed(1)}%)`);
                  }}
                />

                <div className="flex gap-3 mt-4">
                  {!isMonitoring ? (
                    <motion.button
                      className="flex-1 px-6 py-3 bg-success text-black rounded-2xl font-bold tracking-wide futuristic-button neon-glow"
                      onClick={handleStartMonitoring}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      style={{ boxShadow: "0 0 20px rgba(0, 255, 179, 0.4)" }}
                    >
                      <Play className="w-4 h-4 mr-2 inline" />
                      Start Monitoring
                    </motion.button>
                  ) : (
                    <motion.button
                      className="flex-1 px-6 py-3 bg-danger text-white rounded-2xl font-bold tracking-wide futuristic-button neon-glow"
                      onClick={handleStopMonitoring}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      style={{ boxShadow: "0 0 20px rgba(255, 59, 48, 0.4)" }}
                    >
                      <Square className="w-4 h-4 mr-2 inline" />
                      Stop Monitoring
                    </motion.button>
                  )}
                  <motion.button
                    className="px-6 py-3 bg-white/5 text-white rounded-2xl font-bold tracking-wide border border-white/20 hover:bg-white/10 futuristic-button"
                    onClick={handleSaveReport}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Save className="w-4 h-4 mr-2 inline" />
                    Save
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Alerts Panel */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="futuristic-card floating-shadow h-full">
              <div className="p-6 border-b border-white/10">
                <h3 className="text-lg font-display font-semibold text-white flex items-center gap-2 tracking-tight">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                  Live Alerts
                </h3>
              </div>
              <div className="p-6">
                <motion.div
                  className="space-y-3 max-h-[500px] overflow-y-auto"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {/* Suspicious Alert */}
                  <motion.div
                    variants={alertVariants}
                    className="p-4 border border-warning/30 bg-warning/10 rounded-2xl backdrop-blur-sm hover-lift fade-in"
                    style={{
                      boxShadow: "0 0 15px rgba(255, 176, 32, 0.3)",
                    }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start gap-3">
                      <motion.div
                        className="w-10 h-10 bg-warning/20 rounded-xl flex items-center justify-center flex-shrink-0 border border-warning/40"
                        animate={{ rotate: [0, -10, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2, delay: 0 }}
                        style={{ boxShadow: "0 0 15px rgba(255, 176, 32, 0.3)" }}
                      >
                        <AlertTriangle className="w-5 h-5 text-warning" />
                      </motion.div>
                      <div className="flex-1">
                        <p className="font-bold text-sm text-white tracking-wide">Challenge Pending</p>
                        <p className="text-xs text-white/60 mt-1 font-medium">
                          John Doe: Please turn your head left and right
                        </p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-white/50">
                          <Clock className="w-3 h-3" />
                          <span>30s remaining</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Verified Alert */}
                  <motion.div
                    variants={alertVariants}
                    className="p-4 border border-success/30 bg-success/10 rounded-2xl backdrop-blur-sm hover-lift fade-in"
                    style={{
                      boxShadow: "0 0 15px rgba(0, 255, 179, 0.3)",
                    }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start gap-3">
                      <motion.div
                        className="w-10 h-10 bg-success/20 rounded-xl flex items-center justify-center flex-shrink-0 border border-success/40"
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        style={{ boxShadow: "0 0 15px rgba(0, 255, 179, 0.3)" }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      </motion.div>
                      <div className="flex-1">
                        <p className="font-bold text-sm text-white tracking-wide">Verified</p>
                        <p className="text-xs text-white/60 mt-1 font-medium">
                          Sarah Smith marked present
                        </p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-white/50">
                          <Clock className="w-3 h-3" />
                          <span>Just now</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Warning Alert */}
                  <motion.div
                    variants={alertVariants}
                    className="p-4 border border-danger/30 bg-danger/10 rounded-2xl backdrop-blur-sm hover-lift fade-in"
                    style={{
                      boxShadow: "0 0 15px rgba(255, 59, 48, 0.3)",
                    }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start gap-3">
                      <motion.div
                        className="w-10 h-10 bg-danger/20 rounded-xl flex items-center justify-center flex-shrink-0 border border-danger/40"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        style={{ boxShadow: "0 0 15px rgba(255, 59, 48, 0.3)" }}
                      >
                        <AlertTriangle className="w-5 h-5 text-danger" />
                      </motion.div>
                      <div className="flex-1">
                        <p className="font-bold text-sm text-white tracking-wide">Suspicious Activity</p>
                        <p className="text-xs text-white/60 mt-1 font-medium">
                          Unknown face detected at desk 12
                        </p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-white/50">
                          <Clock className="w-3 h-3" />
                          <span>2 min ago</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
