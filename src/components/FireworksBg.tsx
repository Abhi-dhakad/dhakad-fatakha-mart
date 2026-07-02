import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
}

interface Firework {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
  exploded: boolean;
}

export default function FireworksBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const fireworks: Firework[] = [];

    // Premium luxury colors: Gold, amber, copper, bronze, white sparkle
    const goldColors = [
      'rgba(247, 231, 190, ', // Gold 200
      'rgba(238, 208, 141, ', // Gold 300
      'rgba(197, 160, 71, ',  // Gold 500
      'rgba(255, 215, 0, ',   // Pure Gold
      'rgba(255, 140, 0, ',   // Orange spark
      'rgba(255, 255, 255, '  // Diamond spark
    ];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const createExplosion = (x: number, y: number, colorPrefix: string) => {
      const count = 40 + Math.floor(Math.random() * 30);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 4;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed + 0.5, // slightly drifting down (gravity)
          color: colorPrefix,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.02,
          size: 1 + Math.random() * 2,
        });
      }
    };

    const launchFirework = () => {
      if (fireworks.length > 5) return; // limit active launchers
      const x = Math.random() * width;
      const y = height;
      const targetY = height * 0.15 + Math.random() * (height * 0.4);
      const color = goldColors[Math.floor(Math.random() * goldColors.length)];
      fireworks.push({
        x,
        y,
        targetY,
        vy: -5 - Math.random() * 4,
        color,
        exploded: false,
      });
    };

    // Periodic automatic launches
    let launchTimer = setInterval(() => {
      // 40% chance every 2 seconds
      if (Math.random() < 0.4) {
        launchFirework();
      }
    }, 2000);

    // Click to launch at custom coordinates
    const handleCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const color = goldColors[Math.floor(Math.random() * goldColors.length)];
      
      // Directly create an explosion at click point
      createExplosion(x, y, color);
    };

    canvas.addEventListener('click', handleCanvasClick);

    const updateAndRender = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.2)'; // slow trail effect
      ctx.fillRect(0, 0, width, height);

      // 1. Process fireworks rising
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        fw.y += fw.vy;
        
        // draw rocket spark trailing
        ctx.beginPath();
        ctx.arc(fw.x, fw.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = fw.color + '0.8)';
        ctx.fill();

        // trigger explosion
        if (fw.y <= fw.targetY) {
          createExplosion(fw.x, fw.y, fw.color);
          fireworks.splice(i, 1);
        }
      }

      // 2. Process explosion particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03; // gravity factor
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.alpha + ')';
        
        // subtle sparkle glow effect
        if (Math.random() > 0.4) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = 'rgba(197, 160, 71, 0.4)';
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0; // reset

      animationFrameId = requestAnimationFrame(updateAndRender);
    };

    updateAndRender();

    // Launch initial firework quickly
    setTimeout(launchFirework, 500);
    setTimeout(launchFirework, 1500);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('click', handleCanvasClick);
      }
      clearInterval(launchTimer);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="fireworks-canvas"
      className="absolute inset-0 w-full h-full pointer-events-auto block cursor-crosshair opacity-35"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
