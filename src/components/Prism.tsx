import { useEffect, useRef } from "react";

interface PrismProps {
  animationType?: "rotate" | "pulse" | "wave";
  timeScale?: number;
  height?: number;
  baseWidth?: number;
  scale?: number;
  hueShift?: number;
  colorFrequency?: number;
  noise?: number;
  glow?: number;
}

const Prism = ({
  animationType = "rotate",
  timeScale = 1,
  height = 3.5,
  baseWidth = 5.5,
  scale = 3.6,
  hueShift = 0,
  colorFrequency = 1,
  noise = 0.5,
  glow = 1,
}: PrismProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const drawPrism = () => {
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Calculate rotation based on animation type
      let rotation = 0;
      if (animationType === "rotate") {
        rotation = (time * timeScale * 0.01) % (Math.PI * 2);
      } else if (animationType === "pulse") {
        rotation = Math.sin(time * timeScale * 0.01) * 0.5;
      } else if (animationType === "wave") {
        rotation = Math.sin(time * timeScale * 0.01) * Math.PI;
      }

      // Base dimensions
      const baseW = baseWidth * scale;
      const h = height * scale;

      // Calculate hue with color frequency and hue shift
      const hue = (time * colorFrequency * 0.1 + hueShift) % 360;

      // Draw prism faces
      const faces = 6; // Hexagonal prism
      const angleStep = (Math.PI * 2) / faces;

      // Create gradient for glow effect
      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        baseW * 2
      );

      for (let i = 0; i < faces; i++) {
        const angle1 = i * angleStep + rotation;
        const angle2 = (i + 1) * angleStep + rotation;

        const x1 = centerX + Math.cos(angle1) * baseW;
        const y1 = centerY + Math.sin(angle1) * baseW;
        const x2 = centerX + Math.cos(angle2) * baseW;
        const y2 = centerY + Math.sin(angle2) * baseW;

        // Top face
        const topY1 = centerY - h / 2;
        const topY2 = centerY - h / 2;

        // Bottom face
        const bottomY1 = centerY + h / 2;
        const bottomY2 = centerY + h / 2;

        // Calculate face color with noise
        const faceHue = (hue + i * (360 / faces) + (Math.random() - 0.5) * noise * 20) % 360;
        const saturation = 70 + noise * 30;
        const lightness = 50 + Math.sin(time * 0.01 + i) * 10;

        // Draw side face
        ctx.beginPath();
        ctx.moveTo(x1, topY1);
        ctx.lineTo(x2, topY2);
        ctx.lineTo(x2, bottomY2);
        ctx.lineTo(x1, bottomY1);
        ctx.closePath();

        // Add glow effect
        if (glow > 0) {
          ctx.shadowBlur = glow * 20;
          ctx.shadowColor = `hsl(${faceHue}, ${saturation}%, ${lightness}%)`;
        }

        ctx.fillStyle = `hsla(${faceHue}, ${saturation}%, ${lightness}%, 0.8)`;
        ctx.fill();

        // Draw edges
        ctx.strokeStyle = `hsl(${faceHue}, ${saturation}%, ${lightness + 20}%)`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw top and bottom faces
      ctx.beginPath();
      for (let i = 0; i <= faces; i++) {
        const angle = i * angleStep + rotation;
        const x = centerX + Math.cos(angle) * baseW;
        const y = centerY - h / 2 + Math.sin(angle) * baseW * 0.1;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.fillStyle = `hsla(${hue}, 70%, 60%, 0.6)`;
      ctx.fill();
      ctx.strokeStyle = `hsl(${hue}, 70%, 70%)`;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i <= faces; i++) {
        const angle = i * angleStep + rotation;
        const x = centerX + Math.cos(angle) * baseW;
        const y = centerY + h / 2 + Math.sin(angle) * baseW * 0.1;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.fillStyle = `hsla(${hue}, 70%, 50%, 0.6)`;
      ctx.fill();
      ctx.strokeStyle = `hsl(${hue}, 70%, 60%)`;
      ctx.stroke();

      // Reset shadow
      ctx.shadowBlur = 0;

      time += 1;
      animationFrameRef.current = requestAnimationFrame(drawPrism);
    };

    drawPrism();

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [animationType, timeScale, height, baseWidth, scale, hueShift, colorFrequency, noise, glow]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
      }}
    />
  );
};

export default Prism;

