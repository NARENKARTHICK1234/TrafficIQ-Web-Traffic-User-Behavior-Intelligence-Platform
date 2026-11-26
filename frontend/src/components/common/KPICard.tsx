import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { KPICardData } from '../../types/analytics';

interface Props {
  data: KPICardData;
  icon?: React.ReactNode;
}

export const KPICard: React.FC<Props> = ({ data, icon }) => {
  if (!data) return null;

  const isPositive = data.change_pct > 0;
  const isNeutral = data.change_pct === 0;

  // Render SVG Sparkline
  const sparklinePoints = data.sparkline && data.sparkline.length > 0 ? data.sparkline : [10, 15, 12, 18, 24, 20, 28];
  const minVal = Math.min(...sparklinePoints);
  const maxVal = Math.max(...sparklinePoints);
  const range = maxVal - minVal || 1;
  const width = 80;
  const height = 28;
  
  const points = sparklinePoints
    .map((val, idx) => {
      const x = (idx / (sparklinePoints.length - 1)) * width;
      const y = height - ((val - minVal) / range) * (height - 6) - 3;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group hover:border-neon/40 hover:shadow-[0_0_25px_-5px_rgba(124,58,237,0.35)] transition-all duration-300">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-slate-400 tracking-wide uppercase">
          {data.title}
        </span>
        {icon && (
          <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyanAccent">
            {icon}
          </div>
        )}
      </div>

      {/* Main Metric Value */}
      <div className="flex items-baseline gap-1.5 mb-3">
        <span className="font-display font-bold text-2xl lg:text-3xl text-white tracking-tight">
          {typeof data.value === 'number' ? data.value.toLocaleString() : data.value}
        </span>
        {data.unit && (
          <span className="text-sm font-medium text-slate-400">
            {data.unit}
          </span>
        )}
      </div>

      {/* Bottom Row: Percentage Pill & Sparkline */}
      <div className="flex items-center justify-between pt-2 border-t border-white/5">
        <div className="flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-md ${
              isNeutral
                ? 'bg-slate-700/50 text-slate-300'
                : isPositive
                ? 'bg-emeraldAccent/15 text-emeraldAccent border border-emeraldAccent/30'
                : 'bg-coralAccent/15 text-coralAccent border border-coralAccent/30'
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : isNeutral ? (
              <Minus className="w-3.5 h-3.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5" />
            )}
            {Math.abs(data.change_pct)}%
          </span>
          <span className="text-[11px] text-slate-400 hidden sm:inline">vs prev period</span>
        </div>

        {/* Mini Sparkline Curve */}
        <svg width={width} height={height} className="overflow-visible">
          <polyline
            fill="none"
            stroke={isPositive ? '#10B981' : '#F43F5E'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />
        </svg>
      </div>
    </div>
  );
};
