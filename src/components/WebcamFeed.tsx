import { useEffect, useRef, useState } from "react";
import { Camera, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

interface DetectedFace {
  studentId: string;
  name: string;
  confidence: number;
  timestamp: Date;
}

interface WebcamFeedProps {
  isActive: boolean;
  onFaceDetected?: (face: DetectedFace) => void;
}

export const WebcamFeed = ({ isActive, onFaceDetected }: WebcamFeedProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string>("");
  const [detectedFaces, setDetectedFaces] = useState<DetectedFace[]>([]);

  // Mock students for simulation
  const mockStudents = [
    { id: "STU001", name: "John Doe" },
    { id: "STU002", name: "Sarah Smith" },
    { id: "STU003", name: "Michael Johnson" },
    { id: "STU004", name: "Emily Davis" },
  ];

  useEffect(() => {
    let stream: MediaStream | null = null;
    let animationId: number;
    let detectionInterval: NodeJS.Timeout;
    let isComponentMounted = true;

    const startWebcam = async () => {
      if (!isComponentMounted) return;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720, facingMode: "user" },
          audio: false,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setHasPermission(true);
          setError("");
        }
      } catch (err) {
        console.error("Error accessing webcam:", err);
        setHasPermission(false);
        setError("Unable to access webcam. Please grant camera permissions.");
      }
    };

    const drawFrame = () => {
      if (videoRef.current && canvasRef.current && isActive) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        if (ctx && video.readyState === video.HAVE_ENOUGH_DATA) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

          // Draw detection overlay (simulated)
          if (detectedFaces.length > 0) {
            detectedFaces.forEach((face) => {
              // Draw rectangle (simulated face box)
              const x = canvas.width * 0.3;
              const y = canvas.height * 0.2;
              const width = canvas.width * 0.4;
              const height = canvas.height * 0.5;

              ctx.strokeStyle = face.confidence > 90 ? "#00FFB3" : "#FFB020";
              ctx.lineWidth = 3;
              ctx.strokeRect(x, y, width, height);

              // Draw label
              ctx.fillStyle = face.confidence > 90 ? "#00FFB3" : "#FFB020";
              ctx.fillRect(x, y - 30, width, 30);
              ctx.fillStyle = "#000";
              ctx.font = "16px Arial";
              ctx.fillText(
                `${face.name} (${face.confidence.toFixed(1)}%)`,
                x + 10,
                y - 10
              );
            });
          }
        }
      }
      animationId = requestAnimationFrame(drawFrame);
    };

    const simulateFaceDetection = () => {
      if (isActive && Math.random() > 0.3) {
        // 70% chance of detecting a face
        const student = mockStudents[Math.floor(Math.random() * mockStudents.length)];
        const confidence = 85 + Math.random() * 15; // 85-100%

        const detected: DetectedFace = {
          studentId: student.id,
          name: student.name,
          confidence,
          timestamp: new Date(),
        };

        setDetectedFaces([detected]);
        onFaceDetected?.(detected);

        // Clear detection after 2 seconds
        setTimeout(() => {
          setDetectedFaces([]);
        }, 2000);
      }
    };

    if (isActive) {
      startWebcam();
      animationId = requestAnimationFrame(drawFrame);
      detectionInterval = setInterval(simulateFaceDetection, 3000); // Detect every 3 seconds
    }

    return () => {
      isComponentMounted = false;
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      if (detectionInterval) {
        clearInterval(detectionInterval);
      }
      setDetectedFaces([]);
    };
  }, [isActive]);

  if (!isActive) {
    return (
      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
        <div className="text-center">
          <Camera className="w-16 h-16 text-white/50 mx-auto mb-4" />
          <p className="text-white">Camera feed stopped</p>
          <p className="text-sm text-white/70">Click start to begin monitoring</p>
        </div>
      </div>
    );
  }

  if (hasPermission === false) {
    return (
      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
        <div className="text-center text-danger">
          <AlertCircle className="w-16 h-16 mx-auto mb-4" />
          <p className="font-bold mb-2">Camera Access Denied</p>
          <p className="text-sm">{error}</p>
          <p className="text-xs mt-2">Please enable camera permissions in your browser</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
      {/* Video element (hidden, used for capture) */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Canvas for drawing detection overlays */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Live indicator */}
      <motion.div
        className="absolute top-4 right-4 flex items-center gap-2 bg-danger/90 px-3 py-1.5 rounded-full"
        animate={{ opacity: [1, 0.7, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-2 h-2 bg-white rounded-full" />
        <span className="text-white text-xs font-bold">LIVE</span>
      </motion.div>

      {/* Detection info */}
      {detectedFaces.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-sm rounded-lg p-3"
        >
          {detectedFaces.map((face, index) => (
            <div key={index} className="flex items-center justify-between">
              <div>
                <p className="text-white font-bold">{face.name}</p>
                <p className="text-white/60 text-sm">ID: {face.studentId}</p>
              </div>
              <div className="text-right">
                <p
                  className={`font-bold ${
                    face.confidence > 90 ? "text-success" : "text-warning"
                  }`}
                >
                  {face.confidence.toFixed(1)}%
                </p>
                <p className="text-white/60 text-xs">Confidence</p>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Scanning animation */}
      {isActive && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ y: "-100%" }}
          animate={{ y: "100%" }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
        >
          <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        </motion.div>
      )}
    </div>
  );
};
