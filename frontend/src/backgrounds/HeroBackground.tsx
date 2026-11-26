import React from 'react';
import { useTheme } from '../context/ThemeContext';

export const HeroBackground: React.FC = () => {
  const { reducedMotion } = useTheme();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-navy-950">
      {/* Ambient Radial Lights */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-gradient-to-b from-neon/25 via-electric/15 to-transparent blur-[140px] rounded-full" />
      <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] bg-cyanAccent/10 blur-[130px] rounded-full" />
      <div className="absolute top-1/2 -right-40 w-[700px] h-[700px] bg-neon/15 blur-[150px] rounded-full" />

      {/* Cyber Grid SVG */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <circle cx="0" cy="0" r="1.5" fill="rgba(34, 211, 238, 0.4)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      {/* Glowing Starry Globe / Particle Ring (Inspired by Reference 1 - IntelliFlow) */}
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[850px] h-[850px] opacity-40">
        <svg viewBox="0 0 800 800" className={`w-full h-full ${reducedMotion ? '' : 'animate-pulse-slow'}`}>
          <defs>
            <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#2563EB" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#080F20" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="400" cy="400" r="320" fill="url(#globe-glow)" />
          {/* Latitude / Longitude Rings */}
          <ellipse cx="400" cy="400" rx="320" ry="120" fill="none" stroke="rgba(139, 92, 246, 0.3)" strokeDasharray="3 6" />
          <ellipse cx="400" cy="400" rx="320" ry="220" fill="none" stroke="rgba(34, 211, 238, 0.25)" strokeDasharray="4 8" />
          <ellipse cx="400" cy="400" rx="140" ry="320" fill="none" stroke="rgba(96, 165, 250, 0.2)" strokeDasharray="2 6" />
        </svg>
      </div>

      {/* Flowing Subtle Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-96 opacity-30">
        <svg viewBox="0 0 1440 320" className="w-full h-full preserve-3d" preserveAspectRatio="none">
          <path
            fill="rgba(37, 99, 235, 0.15)"
            d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,144C672,139,768,181,864,197.3C960,213,1056,203,1152,181.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
          <path
            fill="rgba(139, 92, 246, 0.12)"
            d="M0,96L60,112C120,128,240,160,360,176C480,192,600,192,720,170.7C840,149,960,107,1080,106.7C1200,107,1320,149,1380,170.7L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          />
        </svg>
      </div>
    </div>
  );
};
