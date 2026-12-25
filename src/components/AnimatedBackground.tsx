import { motion } from "framer-motion";

const AnimatedBackground = () => {
  // Dark mode colors (deeper blues and purples)
  const meshBlue1 = "rgba(37, 99, 235, 0.4)";
  const meshBlue2 = "rgba(124, 58, 237, 0.35)";
  const meshCyan1 = "rgba(8, 145, 178, 0.4)";
  const meshPurple1 = "rgba(139, 92, 246, 0.35)";

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" style={{ background: "linear-gradient(180deg, #0D0D0D 0%, #1A1A1A 100%)" }}>
      {/* Subtle animated gradient overlay */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            `
              radial-gradient(circle at 20% 30%, ${meshBlue1} 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, ${meshPurple1} 0%, transparent 50%),
              radial-gradient(circle at 50% 50%, ${meshCyan1} 0%, transparent 50%),
              radial-gradient(circle at 10% 80%, ${meshBlue2} 0%, transparent 50%)
            `,
            `
              radial-gradient(circle at 30% 40%, ${meshBlue1} 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, ${meshPurple1} 0%, transparent 50%),
              radial-gradient(circle at 60% 40%, ${meshCyan1} 0%, transparent 50%),
              radial-gradient(circle at 20% 70%, ${meshBlue2} 0%, transparent 50%)
            `,
            `
              radial-gradient(circle at 20% 30%, ${meshBlue1} 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, ${meshPurple1} 0%, transparent 50%),
              radial-gradient(circle at 50% 50%, ${meshCyan1} 0%, transparent 50%),
              radial-gradient(circle at 10% 80%, ${meshBlue2} 0%, transparent 50%)
            `,
          ],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: `
            radial-gradient(circle at 20% 30%, ${meshBlue1} 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, ${meshPurple1} 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, ${meshCyan1} 0%, transparent 50%),
            radial-gradient(circle at 10% 80%, ${meshBlue2} 0%, transparent 50%)
          `,
        }}
      />

      {/* Subtle Tech Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(41, 151, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(41, 151, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />
    </div>
  );
};

export default AnimatedBackground;

