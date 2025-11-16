'use client';

import { useEffect, useRef } from 'react';

export const AbstractFinanceBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const waves: Array<{
      y: number;
      amplitude: number;
      frequency: number;
      speed: number;
      color: string;
    }> = [];

    // Create waves (representing price charts)
    for (let i = 0; i < 5; i++) {
      waves.push({
        y: (canvas.height / 6) * (i + 1),
        amplitude: 30 + Math.random() * 50,
        frequency: 0.01 + Math.random() * 0.02,
        speed: 0.02 + Math.random() * 0.03,
        color: i % 2 === 0 ? '#00d4ff' : '#a855f7',
      });
    }

    let time = 0;
    const dataStreams: Array<{
      x: number;
      values: number[];
      speed: number;
    }> = [];

    // Create price chart streams
    for (let i = 0; i < 3; i++) {
      const values: number[] = [];
      for (let j = 0; j < 100; j++) {
        values.push(Math.random() * 100);
      }
      dataStreams.push({
        x: (canvas.width / 4) * (i + 1),
        values,
        speed: 1 + Math.random(),
      });
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      time += 0.05;

      // Draw waves
      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.moveTo(0, wave.y);

        for (let x = 0; x < canvas.width; x += 5) {
          const y =
            wave.y +
            Math.sin(x * wave.frequency + time * wave.speed) * wave.amplitude;
          ctx.lineTo(x, y);
        }

        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.3;
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      // Draw candlestick-like patterns
      for (let i = 0; i < 10; i++) {
        const x = (canvas.width / 11) * (i + 1);
        const baseY = canvas.height * 0.6;
        const height = 50 + Math.sin(time + i) * 30;
        const isGreen = Math.sin(time + i) > 0;

        // Candlestick wick
        ctx.beginPath();
        ctx.moveTo(x, baseY - height * 1.5);
        ctx.lineTo(x, baseY + height * 0.5);
        ctx.strokeStyle = isGreen
          ? 'rgba(16, 185, 129, 0.4)'
          : 'rgba(239, 68, 68, 0.4)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Candlestick body
        ctx.fillStyle = isGreen
          ? 'rgba(16, 185, 129, 0.3)'
          : 'rgba(239, 68, 68, 0.3)';
        ctx.fillRect(x - 8, baseY - height, 16, height);

        // Border
        ctx.strokeStyle = isGreen
          ? 'rgba(16, 185, 129, 0.6)'
          : 'rgba(239, 68, 68, 0.6)';
        ctx.strokeRect(x - 8, baseY - height, 16, height);
      }

      // Draw data streams (price movements)
      dataStreams.forEach((stream) => {
        // Update values (simulate price movement)
        stream.values.shift();
        stream.values.push(
          stream.values[stream.values.length - 1] + (Math.random() - 0.5) * 5
        );

        ctx.beginPath();
        ctx.moveTo(stream.x - 50, canvas.height * 0.3);

        stream.values.forEach((value, index) => {
          const x = stream.x - 50 + index;
          const y = canvas.height * 0.3 + value;
          ctx.lineTo(x, y);
        });

        const gradient = ctx.createLinearGradient(
          stream.x - 50,
          0,
          stream.x + 50,
          0
        );
        gradient.addColorStop(0, 'rgba(0, 212, 255, 0.6)');
        gradient.addColorStop(1, 'rgba(168, 85, 247, 0.6)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // Draw floating numbers (representing price data)
      for (let i = 0; i < 20; i++) {
        const x = Math.sin(time * 0.5 + i) * canvas.width * 0.4 + canvas.width / 2;
        const y = Math.cos(time * 0.3 + i * 0.5) * canvas.height * 0.3 + canvas.height / 2;

        ctx.font = '12px monospace';
        ctx.fillStyle = `rgba(0, 212, 255, ${0.2 + Math.sin(time + i) * 0.1})`;
        ctx.fillText((Math.random() * 10000).toFixed(2), x, y);
      }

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
      className="fixed top-0 left-0 w-full h-full -z-10 opacity-40"
    />
  );
};
