import { motion } from "framer-motion";

const ScanningGrid = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-[5] overflow-hidden">
      {/* Animated Grid Lines */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{
          opacity: 0.15,
        }}
      >
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path
              d="M 50 0 L 0 0 0 50"
              fill="none"
              stroke="rgba(0, 255, 255, 0.3)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Scanning Lines */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-full h-px"
          style={{
            background: `linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.4), transparent)`,
            top: `${(i + 1) * 33}%`,
          }}
          animate={{
            y: ["-100vh", "100vh"],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "linear",
            delay: i * 1.5,
          }}
        />
      ))}

      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-cyan-400/30" />
      <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-cyan-400/30" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-cyan-400/30" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-cyan-400/30" />
    </div>
  );
};

export default ScanningGrid;

