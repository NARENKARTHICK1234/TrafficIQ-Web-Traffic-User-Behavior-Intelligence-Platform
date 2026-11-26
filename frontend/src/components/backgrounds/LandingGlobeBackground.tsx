import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export const LandingGlobeBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Generate 3D spherical particle points
    const particleCount = 420;
    const sphereRadius = Math.min(width, height) * 0.42;
    const particles: { x: number; y: number; z: number; color: string; size: number }[] = [];

    const colors = ['#7C3AED', '#A855F7', '#22D3EE', '#D946EF', '#2563EB', '#F8FAFC'];

    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + 5 ** 0.5) * i;

      particles.push({
        x: sphereRadius * Math.sin(phi) * Math.cos(theta),
        y: sphereRadius * Math.sin(phi) * Math.sin(theta),
        z: sphereRadius * Math.cos(phi),
        color: colors[i % colors.length],
        size: Math.random() * 2 + 1.2,
      });
    }

    // Additional floating star dust particles
    const starCount = 65;
    const stars: { x: number; y: number; size: number; alpha: number; speed: number }[] = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.5,
        alpha: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.3 + 0.1,
      });
    }

    let angleY = 0;
    let angleX = 0.25;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep cinematic base
      const bgGrad = ctx.createRadialGradient(
        width / 2,
        height * 0.45,
        50,
        width / 2,
        height * 0.45,
        Math.max(width, height) * 0.75
      );
      bgGrad.addColorStop(0, '#100D28');
      bgGrad.addColorStop(0.35, '#0B0B16');
      bgGrad.addColorStop(1, '#050509');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Render floating stars
      for (let star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 250, 252, ${star.alpha})`;
        ctx.fill();
        if (!reducedMotion) {
          star.y -= star.speed;
          if (star.y < 0) star.y = height;
        }
      }

      // Draw 3D Globe center
      const centerX = width / 2;
      const centerY = height * 0.48;
      const fov = 380;

      // Sort particles by Z depth for realistic occlusion
      const rotatedParticles = particles.map((p) => {
        // Rotate around Y
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;

        // Rotate slightly around X
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        return { ...p, rx: x1, ry: y2, rz: z2 };
      });

      rotatedParticles.sort((a, b) => a.rz - b.rz);

      // Render inner ambient glow of sphere
      const sphereGlow = ctx.createRadialGradient(
        centerX,
        centerY,
        sphereRadius * 0.1,
        centerX,
        centerY,
        sphereRadius * 1.05
      );
      sphereGlow.addColorStop(0, 'rgba(124, 58, 237, 0.28)');
      sphereGlow.addColorStop(0.5, 'rgba(217, 70, 239, 0.15)');
      sphereGlow.addColorStop(0.85, 'rgba(37, 99, 235, 0.08)');
      sphereGlow.addColorStop(1, 'rgba(5, 5, 9, 0)');
      ctx.fillStyle = sphereGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, sphereRadius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Render spherical points
      for (let p of rotatedParticles) {
        const scale = fov / (fov + p.rz);
        const x2d = centerX + p.rx * scale;
        const y2d = centerY + p.ry * scale;

        // Closer particles are brighter and larger
        const depthAlpha = Math.max(0.12, Math.min(1, (p.rz + sphereRadius) / (sphereRadius * 2)));
        const radius = Math.max(0.6, p.size * scale * (0.8 + depthAlpha * 0.5));

        ctx.beginPath();
        ctx.arc(x2d, y2d, radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = depthAlpha * 0.95;
        ctx.fill();

        // Subtle glow for front-most particles
        if (p.rz > sphereRadius * 0.4) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
        } else {
          ctx.shadowBlur = 0;
        }
      }

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1.0;

      // Update rotation
      if (!reducedMotion) {
        angleY += 0.0035;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-[#050509]">
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Cinematic Ambient Glow Overlays */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-neon/25 via-magenta/15 to-transparent blur-[140px] rounded-full" />
      <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] bg-cyanAccent/10 blur-[140px] rounded-full" />
      <div className="absolute top-1/2 -right-40 w-[700px] h-[700px] bg-neon/15 blur-[160px] rounded-full" />

      {/* Cyber Grid pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="landing-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <circle cx="0" cy="0" r="1.5" fill="rgba(217, 70, 239, 0.4)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#landing-grid)" />
      </svg>
    </div>
  );
};
