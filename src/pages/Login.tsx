import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Camera } from "lucide-react";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { motion } from "framer-motion";

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");
  const [isLoading, setIsLoading] = useState(false);
  const [glitch, setGlitch] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(email, password, role);
      toast.success("Login successful!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleButtonClick = () => {
    setGlitch(true);
    setTimeout(() => setGlitch(false), 300);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "linear-gradient(180deg, #0D0D0D 0%, #1A1A1A 100%)" }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="futuristic-card floating-shadow fade-in">
          <div className="p-8 space-y-6 text-center">
            <motion.div
              className="mx-auto w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-3xl flex items-center justify-center neon-glow"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.1, rotate: 360 }}
              style={{ boxShadow: "0 0 30px rgba(41, 151, 255, 0.5)" }}
            >
              <Camera className="w-10 h-10 text-white" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-5xl font-algerian text-white tracking-wider" style={{ textShadow: '0 0 20px rgba(41, 151, 255, 0.8), 0 0 40px rgba(41, 151, 255, 0.6), 2px 2px 4px rgba(41, 151, 255, 0.5)' }}>SPAR</h2>
              <p className="text-white/60 mt-2 font-medium tracking-wide">Spoof Prevention and Attendance Recognition</p>
            </motion.div>
          </div>
          <div className="px-8 pb-8">
            <motion.form
              onSubmit={handleLogin}
              className="space-y-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Label htmlFor="role" className="text-white font-medium tracking-wide">Login As</Label>
                <Select value={role} onValueChange={(value: UserRole) => setRole(value)}>
                  <SelectTrigger
                    id="role"
                    className="glass-panel border-white/20 text-white h-12 rounded-2xl"
                  >
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent className="glass-panel border-white/20">
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="teacher">Teacher</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Label htmlFor="email" className="text-white font-medium tracking-wide">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="teacher@school.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-panel border-white/20 text-white placeholder:text-white/40 h-12 rounded-2xl"
                  required
                />
              </motion.div>
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <Label htmlFor="password" className="text-white font-medium tracking-wide">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-panel border-white/20 text-white placeholder:text-white/40 h-12 rounded-2xl"
                  required
                />
              </motion.div>
              <motion.button
                type="submit"
                className={`w-full px-6 py-4 bg-primary text-white rounded-2xl font-bold tracking-wide futuristic-button neon-glow ${
                  glitch ? "glitch-effect" : ""
                }`}
                disabled={isLoading}
                onClick={handleButtonClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                style={{ boxShadow: "0 0 25px rgba(41, 151, 255, 0.5)" }}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </motion.button>
            </motion.form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
