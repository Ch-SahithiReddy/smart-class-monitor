import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera, Database, Cpu, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Settings = () => {
  const [suspicionThreshold, setSuspicionThreshold] = useState([10]);
  const [recognitionInterval, setRecognitionInterval] = useState([30]);
  const [challengeTimeout, setChallengeTimeout] = useState([15]);
  const [absenceTimeout, setAbsenceTimeout] = useState([10]);

  const handleSave = () => {
    toast.success("Settings saved successfully");
  };

  return (
    <DashboardLayout>
      <div className="p-8 max-w-4xl">
        <motion.div
          className="mb-8 fade-in"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-display font-bold text-white mb-2 tracking-tight">System Settings</h1>
          <p className="text-white/60 font-medium tracking-wide">Configure detection and monitoring parameters</p>
        </motion.div>

        {/* System Status */}
        <motion.div
          className="futuristic-card floating-shadow mb-6 fade-in"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="p-6 border-b border-white/10">
            <h3 className="text-lg font-display font-semibold text-white tracking-tight">System Status</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-4 glass-panel rounded-2xl">
                <div className="flex items-center gap-3">
                  <Camera className="w-5 h-5 text-success" />
                  <span className="font-bold text-white tracking-wide">Camera</span>
                </div>
                <span className="badge-present text-xs">ONLINE</span>
              </div>
              <div className="flex items-center justify-between p-4 glass-panel rounded-2xl">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-success" />
                  <span className="font-bold text-white tracking-wide">Database</span>
                </div>
                <span className="badge-present text-xs">CONNECTED</span>
              </div>
              <div className="flex items-center justify-between p-4 glass-panel rounded-2xl">
                <div className="flex items-center gap-3">
                  <Cpu className="w-5 h-5 text-success" />
                  <span className="font-bold text-white tracking-wide">AI Model</span>
                </div>
                <span className="badge-present text-xs">READY</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Detection Settings */}
        <motion.div
          className="futuristic-card floating-shadow mb-6 fade-in"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="p-6 border-b border-white/10">
            <h3 className="text-lg font-display font-semibold text-white tracking-tight">Detection Parameters</h3>
            <p className="text-sm text-white/60 mt-1 font-medium">Adjust sensitivity and timing for face recognition</p>
          </div>
          <div className="p-6 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <Label className="text-white font-bold tracking-wide">Suspicion Threshold</Label>
                <span className="text-sm font-bold text-primary">{suspicionThreshold[0]}</span>
              </div>
              <Slider
                value={suspicionThreshold}
                onValueChange={setSuspicionThreshold}
                min={5}
                max={20}
                step={1}
                className="mb-2"
              />
              <p className="text-xs text-white/50 font-medium">
                Higher values require more suspicious behavior before triggering alerts
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <Label className="text-white font-bold tracking-wide">Recognition Interval (frames)</Label>
                <span className="text-sm font-bold text-primary">{recognitionInterval[0]}</span>
              </div>
              <Slider
                value={recognitionInterval}
                onValueChange={setRecognitionInterval}
                min={10}
                max={60}
                step={5}
                className="mb-2"
              />
              <p className="text-xs text-white/50 font-medium">
                Frames between face recognition checks (lower = more frequent)
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <Label className="text-white font-bold tracking-wide">Challenge Timeout (seconds)</Label>
                <span className="text-sm font-bold text-primary">{challengeTimeout[0]}</span>
              </div>
              <Slider
                value={challengeTimeout}
                onValueChange={setChallengeTimeout}
                min={5}
                max={30}
                step={5}
                className="mb-2"
              />
              <p className="text-xs text-white/50 font-medium">
                Time given to respond to liveness challenges
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <Label className="text-white font-bold tracking-wide">Absence Timeout (seconds)</Label>
                <span className="text-sm font-bold text-primary">{absenceTimeout[0]}</span>
              </div>
              <Slider
                value={absenceTimeout}
                onValueChange={setAbsenceTimeout}
                min={5}
                max={30}
                step={5}
                className="mb-2"
              />
              <p className="text-xs text-white/50 font-medium">
                Time before marking student as absent after losing face detection
              </p>
            </div>
          </div>
        </motion.div>

        {/* Save Button */}
        <motion.div
          className="flex justify-end fade-in"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            onClick={handleSave}
            className="px-8 py-4 bg-primary text-white rounded-2xl font-bold tracking-wide futuristic-button neon-glow flex items-center"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            style={{ boxShadow: "0 0 25px rgba(41, 151, 255, 0.5)" }}
          >
            <Save className="w-5 h-5 mr-2" />
            Save Settings
          </motion.button>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
