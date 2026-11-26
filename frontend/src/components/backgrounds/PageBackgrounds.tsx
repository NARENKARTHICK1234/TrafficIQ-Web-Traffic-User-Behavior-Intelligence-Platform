import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export type BackgroundVariant =
  | 'overview'
  | 'traffic'
  | 'behavior'
  | 'journeys'
  | 'funnel'
  | 'sources'
  | 'devices'
  | 'geography'
  | 'heatmap'
  | 'pages'
  | 'insights'
  | 'dataset'
  | 'reports'
  | 'settings';

interface BackgroundProps {
  variant: BackgroundVariant;
}

export const PageBackground: React.FC<BackgroundProps> = ({ variant }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Common particles setup
    let step = 0;
    const nodes: { x: number; y: number; vx: number; vy: number; radius: number; color: string }[] = [];
    const count = 35;
    const palette = ['#7C3AED', '#22D3EE', '#D946EF', '#2563EB'];

    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2.2 + 1,
        color: palette[i % palette.length],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep cinematic base fill
      const baseGrad = ctx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, '#050509');
      baseGrad.addColorStop(0.5, '#080814');
      baseGrad.addColorStop(1, '#050509');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // PAGE-SPECIFIC VISUALIZATIONS
      switch (variant) {
        case 'overview': {
          // Glowing data waves and digital grid
          ctx.lineWidth = 1.8;
          for (let w = 0; w < 3; w++) {
            ctx.beginPath();
            const waveColor = w === 0 ? 'rgba(124, 58, 237, 0.22)' : w === 1 ? 'rgba(34, 211, 238, 0.18)' : 'rgba(217, 70, 239, 0.15)';
            ctx.strokeStyle = waveColor;
            for (let x = 0; x < width; x += 15) {
              const y = height * 0.65 + Math.sin(x * 0.003 + step + w) * 60 + Math.cos(x * 0.002 + step * 0.7) * 40;
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
          break;
        }

        case 'traffic': {
          // Flowing neon data streams (horizontal laser telemetry lines)
          ctx.lineWidth = 1.5;
          for (let row = 0; row < 5; row++) {
            const y = height * (0.2 + row * 0.16);
            ctx.strokeStyle = row % 2 === 0 ? 'rgba(34, 211, 238, 0.14)' : 'rgba(124, 58, 237, 0.14)';
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();

            // Pulsing data packet dots
            const packetX = ((step * 180 + row * 220) % (width + 100)) - 50;
            ctx.beginPath();
            ctx.arc(packetX, y, 3, 0, Math.PI * 2);
            ctx.fillStyle = row % 2 === 0 ? '#22D3EE' : '#D946EF';
            ctx.shadowColor = ctx.fillStyle;
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
          break;
        }

        case 'behavior': {
          // Interconnected particle network with proximity lines
          ctx.lineWidth = 0.8;
          for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            if (!reducedMotion) {
              a.x += a.vx;
              a.y += a.vy;
              if (a.x < 0 || a.x > width) a.vx *= -1;
              if (a.y < 0 || a.y > height) a.vy *= -1;
            }

            for (let j = i + 1; j < nodes.length; j++) {
              const b = nodes[j];
              const dist = Math.hypot(a.x - b.x, a.y - b.y);
              if (dist < 140) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(124, 58, 237, ${(1 - dist / 140) * 0.28})`;
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }
            }

            ctx.beginPath();
            ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
            ctx.fillStyle = a.color;
            ctx.globalAlpha = 0.6;
            ctx.fill();
            ctx.globalAlpha = 1.0;
          }
          break;
        }

        case 'journeys': {
          // Connected nodes and flowing navigation paths
          const cx = width * 0.5;
          const cy = height * 0.5;
          ctx.lineWidth = 2.0;

          // Connecting ribbon paths
          const paths = [
            { sx: cx - 350, sy: cy, ex: cx - 100, ey: cy - 120, col: 'rgba(124, 58, 237, 0.25)' },
            { sx: cx - 350, sy: cy, ex: cx - 100, ey: cy + 10, col: 'rgba(34, 211, 238, 0.25)' },
            { sx: cx - 350, sy: cy, ex: cx - 100, ey: cy + 130, col: 'rgba(217, 70, 239, 0.2)' },
            { sx: cx - 100, sy: cy - 120, ex: cx + 180, ey: cy - 60, col: 'rgba(37, 99, 235, 0.25)' },
            { sx: cx - 100, sy: cy + 10, ex: cx + 180, ey: cy + 80, col: 'rgba(16, 185, 129, 0.25)' },
          ];

          paths.forEach((p, idx) => {
            ctx.beginPath();
            ctx.strokeStyle = p.col;
            ctx.moveTo(p.sx, p.sy);
            ctx.bezierCurveTo((p.sx + p.ex) / 2, p.sy, (p.sx + p.ex) / 2, p.ey, p.ex, p.ey);
            ctx.stroke();

            // Waypoint nodes
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, 4, 0, Math.PI * 2);
            ctx.arc(p.ex, p.ey, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#22D3EE';
            ctx.fill();
          });
          break;
        }

        case 'funnel': {
          // Layered glowing funnel shapes / perspective rings
          const cx = width * 0.5;
          const cy = height * 0.45;
          for (let f = 0; f < 5; f++) {
            const rx = 340 - f * 55;
            const ry = 90 - f * 14;
            const yOffset = f * 60;
            ctx.beginPath();
            ctx.ellipse(cx, cy + yOffset, rx, ry, 0, 0, Math.PI * 2);
            ctx.strokeStyle = f === 0 ? 'rgba(124, 58, 237, 0.35)' : f === 4 ? 'rgba(16, 185, 129, 0.35)' : 'rgba(34, 211, 238, 0.25)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
          break;
        }

        case 'sources': {
          // Orbiting particles & circular concentric data ripples
          const cx = width * 0.5;
          const cy = height * 0.5;
          for (let r = 1; r <= 4; r++) {
            const radius = r * 110;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.28 - r * 0.05})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();

            // Orbiting particle
            const orbitAngle = step * (1.2 / r) + r * 1.5;
            const px = cx + Math.cos(orbitAngle) * radius;
            const py = cy + Math.sin(orbitAngle) * radius;
            ctx.beginPath();
            ctx.arc(px, py, 4, 0, Math.PI * 2);
            ctx.fillStyle = r % 2 === 0 ? '#22D3EE' : '#D946EF';
            ctx.shadowColor = ctx.fillStyle;
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
          break;
        }

        case 'devices': {
          // Futuristic device holographic wireframes & cyber grid
          const cx = width * 0.5;
          const cy = height * 0.45;
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.16)';
          ctx.lineWidth = 1.5;

          // Central holographic monitor frame
          ctx.strokeRect(cx - 180, cy - 110, 360, 220);
          ctx.strokeRect(cx - 200, cy - 130, 400, 260);

          // Circuit lines
          ctx.beginPath();
          ctx.moveTo(cx - 200, cy);
          ctx.lineTo(cx - 350, cy);
          ctx.lineTo(cx - 380, cy + 40);
          ctx.moveTo(cx + 200, cy);
          ctx.lineTo(cx + 350, cy);
          ctx.lineTo(cx + 380, cy - 40);
          ctx.stroke();
          break;
        }

        case 'geography': {
          // Glowing digital coordinate particle globe
          const cx = width * 0.5;
          const cy = height * 0.48;
          const radius = Math.min(width, height) * 0.32;

          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.22)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Latitude / longitude ellipses
          for (let lat = 1; lat <= 3; lat++) {
            ctx.beginPath();
            ctx.ellipse(cx, cy, radius, radius * (lat / 3.5), 0, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(124, 58, 237, 0.16)';
            ctx.stroke();
          }

          // Rotating meridian
          const angle = step * 0.8;
          ctx.beginPath();
          ctx.ellipse(cx, cy, Math.abs(Math.sin(angle)) * radius, radius, 0, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(217, 70, 239, 0.22)';
          ctx.stroke();
          break;
        }

        case 'heatmap': {
          // Animated purple and magenta heatmap energy grid
          const cols = 12;
          const rows = 8;
          const cellW = width / cols;
          const cellH = height / rows;

          for (let i = 0; i < cols; i++) {
            for (let j = 0; j < rows; j++) {
              const val = Math.sin(i * 0.5 + step) * Math.cos(j * 0.5 + step * 0.8);
              if (val > 0.4) {
                ctx.fillStyle = `rgba(217, 70, 239, ${(val - 0.4) * 0.25})`;
                ctx.fillRect(i * cellW, j * cellH, cellW, cellH);
              } else if (val < -0.4) {
                ctx.fillStyle = `rgba(124, 58, 237, ${(-val - 0.4) * 0.25})`;
                ctx.fillRect(i * cellW, j * cellH, cellW, cellH);
              }
            }
          }
          break;
        }

        case 'pages': {
          // Glowing performance oscilloscope telemetry lines
          ctx.lineWidth = 1.8;
          for (let l = 0; l < 2; l++) {
            ctx.beginPath();
            ctx.strokeStyle = l === 0 ? 'rgba(34, 211, 238, 0.25)' : 'rgba(16, 185, 129, 0.2)';
            for (let x = 0; x < width; x += 10) {
              const pulse = Math.exp(-Math.pow((x - (width * 0.4 + l * 200)) / 120, 2)) * 80;
              const y = height * (0.45 + l * 0.2) - pulse + Math.sin(x * 0.02 + step * 2) * 8;
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
          break;
        }

        case 'insights': {
          // Futuristic neural network and glowing AI particle orb
          const cx = width * 0.5;
          const cy = height * 0.45;
          const orbGlow = ctx.createRadialGradient(cx, cy, 20, cx, cy, 220);
          orbGlow.addColorStop(0, 'rgba(217, 70, 239, 0.35)');
          orbGlow.addColorStop(0.5, 'rgba(124, 58, 237, 0.18)');
          orbGlow.addColorStop(1, 'rgba(5, 5, 9, 0)');
          ctx.fillStyle = orbGlow;
          ctx.beginPath();
          ctx.arc(cx, cy, 220, 0, Math.PI * 2);
          ctx.fill();
          break;
        }

        case 'dataset': {
          // Glowing digital database storage cylinders
          const cx = width * 0.5;
          const cy = height * 0.45;
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.25)';

          for (let d = 0; d < 3; d++) {
            const dy = cy - 60 + d * 60;
            ctx.beginPath();
            ctx.ellipse(cx, dy, 180, 45, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
          break;
        }

        case 'reports': {
          // Floating document outlines & analytical geometry
          const cx = width * 0.5;
          const cy = height * 0.45;
          ctx.strokeStyle = 'rgba(124, 58, 237, 0.25)';
          ctx.lineWidth = 1.5;

          // Angled geometric blueprint card
          ctx.beginPath();
          ctx.moveTo(cx - 120, cy - 140);
          ctx.lineTo(cx + 140, cy - 110);
          ctx.lineTo(cx + 100, cy + 150);
          ctx.lineTo(cx - 160, cy + 120);
          ctx.closePath();
          ctx.stroke();
          break;
        }

        case 'settings': {
          // Elegant purple-blue-magenta aurora gradient wave
          const aurora = ctx.createLinearGradient(0, height * 0.2, width, height * 0.8);
          aurora.addColorStop(0, 'rgba(124, 58, 237, 0.18)');
          aurora.addColorStop(0.5, 'rgba(217, 70, 239, 0.14)');
          aurora.addColorStop(1, 'rgba(37, 99, 235, 0.16)');
          ctx.fillStyle = aurora;

          ctx.beginPath();
          ctx.moveTo(0, height * 0.3);
          ctx.bezierCurveTo(width * 0.3, height * 0.15, width * 0.7, height * 0.5, width, height * 0.35);
          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.closePath();
          ctx.fill();
          break;
        }
      }

      if (!reducedMotion) {
        step += 0.015;
      }
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [variant, reducedMotion]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[#050509]">
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Atmospheric Radial Light Blurs */}
      <div className="absolute -top-32 -left-32 w-[650px] h-[650px] bg-neon/15 blur-[150px] rounded-full" />
      <div className="absolute top-1/2 -right-32 w-[700px] h-[700px] bg-magenta/12 blur-[160px] rounded-full" />
      <div className="absolute bottom-10 left-1/3 w-[550px] h-[550px] bg-cyanAccent/10 blur-[140px] rounded-full" />

      {/* Subtle Digital Grid Overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`page-grid-${variant}`} width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M 44 0 L 0 0 0 44" fill="none" stroke="currentColor" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#page-grid-${variant})`} />
      </svg>
    </div>
  );
};
