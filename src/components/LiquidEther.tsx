import { useEffect, useRef } from "react";

interface LiquidEtherProps {
  colors?: string[];
  mouseForce?: number;
  cursorSize?: number;
  isViscous?: boolean;
  viscous?: number;
  iterationsViscous?: number;
  iterationsPoisson?: number;
  resolution?: number;
  isBounce?: boolean;
  autoDemo?: boolean;
  autoSpeed?: number;
  autoIntensity?: number;
  takeoverDuration?: number;
  autoResumeDelay?: number;
  autoRampDuration?: number;
}

const LiquidEther = ({
  colors = ["#5227FF", "#FF9FFC", "#B19EEF"],
  mouseForce = 20,
  cursorSize = 100,
  isViscous = false,
  viscous = 30,
  iterationsViscous = 32,
  iterationsPoisson = 32,
  resolution = 0.5,
  isBounce = false,
  autoDemo = true,
  autoSpeed = 0.5,
  autoIntensity = 2.2,
  takeoverDuration = 0.25,
  autoResumeDelay = 3000,
  autoRampDuration = 0.6,
}: LiquidEtherProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const mousePosRef = useRef({ x: 0, y: 0 });
  const isMouseDownRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;
    let autoDemoTime = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mousePosRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };

    const handleMouseDown = () => {
      isMouseDownRef.current = true;
    };

    const handleMouseUp = () => {
      isMouseDownRef.current = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("mouseup", handleMouseUp);
    canvas.addEventListener("mouseleave", handleMouseUp);

    const drawLiquidEther = () => {
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Create gradient background
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      colors.forEach((color, index) => {
        gradient.addColorStop(index / (colors.length - 1), color);
      });

      // Auto demo animation
      if (autoDemo) {
        autoDemoTime += autoSpeed * 0.01;
        const demoX = centerX + Math.sin(autoDemoTime) * (width * 0.3 * autoIntensity);
        const demoY = centerY + Math.cos(autoDemoTime * 0.7) * (height * 0.3 * autoIntensity);
        mousePosRef.current = {
          x: demoX / width,
          y: demoY / height,
        };
      }

      // Draw liquid blobs
      const blobCount = 3;
      for (let i = 0; i < blobCount; i++) {
        const angle = (time * 0.01 + i * (Math.PI * 2) / blobCount) % (Math.PI * 2);
        const radius = 150 + Math.sin(time * 0.02 + i) * 50;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        // Mouse interaction
        const mouseX = mousePosRef.current.x * width;
        const mouseY = mousePosRef.current.y * height;
        const distToMouse = Math.sqrt((x - mouseX) ** 2 + (y - mouseY) ** 2);
        
        let forceX = 0;
        let forceY = 0;
        
        if (distToMouse < cursorSize * 2 && isMouseDownRef.current) {
          const force = (1 - distToMouse / (cursorSize * 2)) * mouseForce;
          forceX = ((x - mouseX) / distToMouse) * force;
          forceY = ((y - mouseY) / distToMouse) * force;
        }

        const finalX = x + forceX;
        const finalY = y + forceY;

        // Create blob path
        const blobRadius = 80 + Math.sin(time * 0.03 + i) * 20;
        const points = 20;
        
        ctx.beginPath();
        for (let j = 0; j <= points; j++) {
          const angle = (j / points) * Math.PI * 2;
          const radius = blobRadius + Math.sin(angle * 3 + time * 0.05) * 15;
          const px = finalX + Math.cos(angle) * radius;
          const py = finalY + Math.sin(angle) * radius;
          
          if (j === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.closePath();

        // Gradient for blob
        const blobGradient = ctx.createRadialGradient(finalX, finalY, 0, finalX, finalY, blobRadius);
        const colorIndex = i % colors.length;
        blobGradient.addColorStop(0, colors[colorIndex] + "FF");
        blobGradient.addColorStop(0.5, colors[colorIndex] + "AA");
        blobGradient.addColorStop(1, colors[colorIndex] + "00");

        ctx.fillStyle = blobGradient;
        ctx.fill();

        // Glow effect
        ctx.shadowBlur = 30;
        ctx.shadowColor = colors[colorIndex];
        ctx.strokeStyle = colors[colorIndex] + "80";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // Draw connecting lines
      ctx.strokeStyle = colors[0] + "40";
      ctx.lineWidth = 1;
      for (let i = 0; i < blobCount; i++) {
        const angle1 = (time * 0.01 + i * (Math.PI * 2) / blobCount) % (Math.PI * 2);
        const radius1 = 150 + Math.sin(time * 0.02 + i) * 50;
        const x1 = centerX + Math.cos(angle1) * radius1;
        const y1 = centerY + Math.sin(angle1) * radius1;

        const nextI = (i + 1) % blobCount;
        const angle2 = (time * 0.01 + nextI * (Math.PI * 2) / blobCount) % (Math.PI * 2);
        const radius2 = 150 + Math.sin(time * 0.02 + nextI) * 50;
        const x2 = centerX + Math.cos(angle2) * radius2;
        const y2 = centerY + Math.sin(angle2) * radius2;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      time += 1;
      animationFrameRef.current = requestAnimationFrame(drawLiquidEther);
    };

    drawLiquidEther();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mousedown", handleMouseDown);
      canvas.removeEventListener("mouseup", handleMouseUp);
      canvas.removeEventListener("mouseleave", handleMouseUp);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [
    colors,
    mouseForce,
    cursorSize,
    isViscous,
    viscous,
    iterationsViscous,
    iterationsPoisson,
    resolution,
    isBounce,
    autoDemo,
    autoSpeed,
    autoIntensity,
    takeoverDuration,
    autoResumeDelay,
    autoRampDuration,
  ]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: -2,
      }}
    />
  );
};

export default LiquidEther;

