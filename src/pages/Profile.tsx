import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { User, Mail, Phone, IdCard } from "lucide-react";
import { motion } from "framer-motion";

const Profile = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="p-8 max-w-4xl mx-auto">
        <motion.div
          className="mb-8 fade-in"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-display font-bold text-white mb-2 tracking-tight">Profile</h1>
          <p className="text-white/60 font-medium tracking-wide">View your profile information</p>
        </motion.div>

        <motion.div
          className="futuristic-card floating-shadow fade-in"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="p-8">
            {/* Profile Photo and Name */}
            <div className="flex flex-col items-center mb-8">
              <motion.div
                className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center neon-glow mb-4"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{ boxShadow: "0 0 30px rgba(41, 151, 255, 0.5)" }}
              >
                <User className="w-16 h-16 text-white" />
              </motion.div>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">{user?.name}</h2>
              <p className="text-white/60 font-medium mt-1 capitalize">{user?.role}</p>
            </div>

            {/* Profile Details */}
            <div className="space-y-4">
              {user?.role === "student" && user?.rollNo && (
                <div className="flex items-center gap-4 p-4 glass-panel rounded-2xl">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                    <IdCard className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-white/60 font-medium">Roll Number</p>
                    <p className="text-lg font-bold text-white tracking-wide">{user.rollNo}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4 p-4 glass-panel rounded-2xl">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white/60 font-medium">Email</p>
                  <p className="text-lg font-bold text-white tracking-wide">{user?.email}</p>
                </div>
              </div>

              {user?.phone && (
                <div className="flex items-center gap-4 p-4 glass-panel rounded-2xl">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-white/60 font-medium">Phone</p>
                    <p className="text-lg font-bold text-white tracking-wide">{user.phone}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4 p-4 glass-panel rounded-2xl">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white/60 font-medium">User ID</p>
                  <p className="text-lg font-bold text-white tracking-wide">{user?.id}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
