import { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { Camera, Users, AlertTriangle, BarChart3, Settings, LogOut, CalendarCheck, UserCog, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user, logout, hasRole } = useAuth();

  const getNavItems = () => {
    if (hasRole(["student"])) {
      return [
        { icon: CalendarCheck, label: "My Attendance", path: "/my-attendance" },
        { icon: User, label: "Profile", path: "/profile" },
      ];
    }
    
    // Admin-only items
    if (hasRole(["admin"])) {
      return [
        { icon: Camera, label: "Live Monitor", path: "/dashboard" },
        { icon: Users, label: "Students", path: "/students" },
        { icon: AlertTriangle, label: "Suspicious", path: "/suspicious" },
        { icon: BarChart3, label: "Analytics", path: "/analytics" },
        { icon: UserCog, label: "Teacher Management", path: "/user-management" },
        { icon: Settings, label: "Settings", path: "/settings" },
        { icon: User, label: "Profile", path: "/profile" },
      ];
    }
    
    // Teacher nav items
    return [
      { icon: Camera, label: "Live Monitor", path: "/dashboard" },
      { icon: Users, label: "Students", path: "/students" },
      { icon: AlertTriangle, label: "Suspicious", path: "/suspicious" },
      { icon: BarChart3, label: "Analytics", path: "/analytics" },
      { icon: User, label: "Profile", path: "/profile" },
    ];
  };

  const navItems = getNavItems();

  const navVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.3,
        ease: "easeOut",
      },
    }),
  };

  return (
    <div className="min-h-screen flex relative" style={{ background: "linear-gradient(180deg, #0D0D0D 0%, #1A1A1A 100%)", zIndex: 1 }}>
      {/* Premium Sidebar */}
      <motion.aside
        className="w-64 glass-panel flex flex-col m-4 rounded-2xl floating-shadow"
        style={{ zIndex: 20 }}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <motion.div
          className="p-6 border-b border-white/10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <div className="flex items-center gap-3">
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center neon-glow"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ boxShadow: "0 0 20px rgba(41, 151, 255, 0.4)" }}
            >
              <Camera className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <h1 className="font-display font-bold text-lg text-white tracking-tight">SPAR</h1>
              <p className="text-xs text-white/60 font-medium">{user?.name}</p>
            </div>
          </div>
        </motion.div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item, index) => (
            <motion.div
              key={item.path}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={navVariants}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 font-medium ${
                    isActive
                      ? "bg-primary/20 text-white border border-primary/40 shadow-[0_0_20px_rgba(41,151,255,0.3)]"
                      : "text-white/60 hover:bg-white/5 hover:text-white hover:border hover:border-white/10"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <motion.div
                      animate={isActive ? { scale: 1.15 } : { scale: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                    </motion.div>
                    <span className="tracking-wide">{item.label}</span>
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </nav>

        <motion.div
          className="p-4 border-t border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <motion.button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300 font-medium tracking-wide futuristic-button"
            onClick={logout}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <LogOut className="w-5 h-5" />
            Logout
          </motion.button>
        </motion.div>
      </motion.aside>

      {/* Main Content */}
      <motion.main
        className="flex-1 overflow-auto relative"
        style={{ zIndex: 10 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {children}
      </motion.main>
    </div>
  );
};

export default DashboardLayout;
