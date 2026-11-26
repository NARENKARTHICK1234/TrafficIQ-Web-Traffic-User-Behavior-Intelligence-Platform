import React from 'react';

interface Props {
  value: number; // 0 to 100
  title?: string;
  subtitle?: string;
}

export const GaugeMeter: React.FC<Props> = ({ value, title = 'Engagement Score', subtitle = 'Platform Average' }) => {
  const clamped = Math.max(0, Math.min(100, value));
  const totalTicks = 28;
  const activeTicks = Math.round((clamped / 100) * totalTicks);

  // SVG semicircular radial gauge with tick bars (inspired by Reference 4)
  const radius = 80;
  const cx = 110;
  const cy = 110;

  const ticks = Array.from({ length: totalTicks }, (_, i) => {
    // Semi-circle from -180 deg (left) to 0 deg (right)
    const angleDeg = -180 + (i / (totalTicks - 1)) * 180;
    const angleRad = (angleDeg * Math.PI) / 180;
    
    const x1 = cx + (radius - 12) * Math.cos(angleRad);
    const y1 = cy + (radius - 12) * Math.sin(angleRad);
    const x2 = cx + radius * Math.cos(angleRad);
    const y2 = cy + radius * Math.sin(angleRad);

    const isActive = i < activeTicks;
    // Gradient color from electric to neon to cyan
    const strokeColor = isActive ? (i < totalTicks * 0.5 ? '#2563EB' : i < totalTicks * 0.8 ? '#8B5CF6' : '#22D3EE') : 'rgba(255, 255, 255, 0.1)';

    return { x1, y1, x2, y2, strokeColor, isActive };
  });

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative">
        <svg width="220" height="135" viewBox="0 0 220 135" className="overflow-visible">
          {ticks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.strokeColor}
              strokeWidth="3.5"
              strokeLinecap="round"
              className="transition-all duration-500"
            />
          ))}
        </svg>

        {/* Center Metric Display */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-center">
          <span className="font-display font-bold text-3xl text-white tracking-tight">
            {clamped}%
          </span>
          <span className="block text-[11px] text-slate-400 font-medium -mt-1">
            {subtitle}
          </span>
        </div>
      </div>

      <span className="text-xs font-semibold text-slate-300 mt-2 uppercase tracking-wider">
        {title}
      </span>
    </div>
  );
};
