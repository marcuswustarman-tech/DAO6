'use client';

import { useEffect, useRef } from 'react';

export const GlobalDataFlowBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const globeRadius = Math.min(canvas.width, canvas.height) * 0.3;

    const dataPoints: Array<{
      angle: number;
      distance: number;
      speed: number;
      color: string;
    }> = [];

    // Create data streams
    for (let i = 0; i < 100; i++) {
      dataPoints.push({
        angle: Math.random() * Math.PI * 2,
        distance: globeRadius + Math.random() * 200,
        speed: 0.001 + Math.random() * 0.003,
        color:
          Math.random() > 0.5
            ? 'rgba(0, 212, 255, 0.6)'
            : 'rgba(168, 85, 247, 0.6)',
      });
    }

    let rotation = 0;

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      rotation += 0.001;

      // Draw globe
      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.2)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw latitude lines
      for (let i = 1; i < 5; i++) {
        ctx.beginPath();
        const y = centerY - globeRadius + (globeRadius * 2 * i) / 5;
        const width = Math.sqrt(
          globeRadius * globeRadius -
            Math.pow(y - centerY, 2)
        );
        ctx.ellipse(centerX, y, width, width * 0.2, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw longitude lines
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI / 4) * i + rotation;
        ctx.beginPath();
        ctx.ellipse(
          centerX,
          centerY,
          globeRadius * Math.abs(Math.cos(angle)),
          globeRadius,
          angle,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw and update data points
      dataPoints.forEach((point) => {
        point.angle += point.speed;

        const x = centerX + Math.cos(point.angle) * point.distance;
        const y = centerY + Math.sin(point.angle) * point.distance;

        // Draw data point
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = point.color;
        ctx.fill();

        // Draw trail
        const trailLength = 20;
        for (let i = 0; i < trailLength; i++) {
          const trailAngle = point.angle - (i * point.speed * 2);
          const trailX = centerX + Math.cos(trailAngle) * point.distance;
          const trailY = centerY + Math.sin(trailAngle) * point.distance;
          const opacity = (trailLength - i) / trailLength;

          ctx.beginPath();
          ctx.arc(trailX, trailY, 1, 0, Math.PI * 2);
          ctx.fillStyle = point.color.replace('0.6', `${opacity * 0.6}`);
          ctx.fill();
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 opacity-50"
    />
  );
};
