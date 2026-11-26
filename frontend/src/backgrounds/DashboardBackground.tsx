import React from 'react';

interface Props {
  variant?: 'overview' | 'traffic' | 'behavior' | 'journeys' | 'funnel' | 'sources' | 'devices' | 'geography' | 'heatmap' | 'pages' | 'insights' | 'dataset' | 'reports' | 'settings';
}

export const DashboardBackground: React.FC<Props> = ({ variant = 'overview' }) => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-navy-950/90 dark:bg-navy-950">
      {/* Ambient Lighting based on page variant */}
      {variant === 'overview' && (
        <>
          <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-electric/10 blur-[130px] rounded-full" />
          <div className="absolute top-1/2 -right-32 w-[650px] h-[650px] bg-neon/12 blur-[140px] rounded-full" />
          <div className="absolute bottom-10 left-1/3 w-[500px] h-[500px] bg-cyanAccent/8 blur-[120px] rounded-full" />
        </>
      )}

      {variant === 'journeys' && (
        <>
          <div className="absolute top-10 right-10 w-[700px] h-[500px] bg-neon/15 blur-[150px] rounded-full" />
          <div className="absolute bottom-10 left-10 w-[600px] h-[600px] bg-cyanAccent/12 blur-[140px] rounded-full" />
        </>
      )}

      {variant === 'funnel' && (
        <>
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-neon/15 via-electric/15 to-cyanAccent/10 blur-[140px] rounded-full" />
        </>
      )}

      {variant === 'geography' && (
        <>
          <div className="absolute top-20 left-1/4 w-[700px] h-[600px] bg-electric/12 blur-[150px] rounded-full" />
          <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-emeraldAccent/10 blur-[130px] rounded-full" />
        </>
      )}

      {variant === 'heatmap' && (
        <>
          <div className="absolute -top-20 right-1/3 w-[600px] h-[500px] bg-amberAccent/8 blur-[130px] rounded-full" />
          <div className="absolute bottom-10 left-10 w-[550px] h-[550px] bg-neon/10 blur-[140px] rounded-full" />
        </>
      )}

      {variant === 'insights' && (
        <>
          <div className="absolute top-10 left-1/3 w-[650px] h-[650px] bg-neon/18 blur-[150px] rounded-full animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-cyanAccent/10 blur-[120px] rounded-full" />
        </>
      )}

      {!['overview', 'journeys', 'funnel', 'geography', 'heatmap', 'insights'].includes(variant) && (
        <>
          <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-neon/10 blur-[140px] rounded-full" />
          <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-electric/10 blur-[140px] rounded-full" />
        </>
      )}

      {/* Subtle Grid Pattern Overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.035] dark:opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`dash-grid-${variant}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#dash-grid-${variant})`} />
      </svg>
    </div>
  );
};
