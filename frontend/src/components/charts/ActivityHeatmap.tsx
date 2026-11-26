import React, { useState } from 'react';
import { Flame, Clock } from 'lucide-react';

interface HourCell {
  hour: number;
  count: number;
  intensity: number;
}

interface DayRow {
  day: string;
  hours: HourCell[];
}

interface Props {
  matrix: DayRow[];
  peakHour?: number;
  peakCount?: number;
}

export const ActivityHeatmap: React.FC<Props> = ({ matrix, peakHour, peakCount }) => {
  const [hoveredCell, setHoveredCell] = useState<{ day: string; hour: number; count: number } | null>(null);

  if (!matrix || matrix.length === 0) {
    return <div className="text-slate-400 text-sm py-8 text-center">No heatmap activity recorded.</div>;
  }

  const hoursHeader = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="space-y-4">
      {/* Top Controls & Peak Activity Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-cyanAccent" />
          <span className="text-slate-300 font-medium">Day-of-Week vs Hour-of-Day Traffic Intensity</span>
        </div>

        {peakHour !== undefined && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-neon/15 border border-neon/30 text-neon font-semibold">
            <Flame className="w-3.5 h-3.5 text-amberAccent" />
            <span>Peak Activity: {peakHour}:00 - {peakHour + 1}:00 ({peakCount?.toLocaleString()} events)</span>
          </div>
        )}
      </div>

      {/* Heatmap Grid */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[760px] space-y-1.5">
          {/* Hour Labels */}
          <div className="flex items-center pl-24 pr-2 text-[10px] font-mono text-slate-400">
            {hoursHeader.map((h) => (
              <div key={h} className="flex-1 text-center">
                {h % 3 === 0 ? `${h}h` : '·'}
              </div>
            ))}
          </div>

          {/* Matrix Rows */}
          {matrix.map((row) => (
            <div key={row.day} className="flex items-center gap-2">
              <span className="w-20 text-xs font-medium text-slate-300 text-right pr-2 shrink-0">
                {row.day.slice(0, 3)}
              </span>

              <div className="flex-1 flex items-center gap-1">
                {row.hours.map((cell) => {
                  // Color intensity mapping inspired by Reference 4 (Insighta)
                  const alpha = Math.max(0.06, cell.intensity);
                  const isHovered = hoveredCell?.day === row.day && hoveredCell?.hour === cell.hour;

                  return (
                    <div
                      key={cell.hour}
                      onMouseEnter={() => setHoveredCell({ day: row.day, hour: cell.hour, count: cell.count })}
                      onMouseLeave={() => setHoveredCell(null)}
                      className="flex-1 h-7 rounded-[5px] transition-all duration-150 cursor-pointer relative"
                      style={{
                        backgroundColor: cell.count === 0 ? 'rgba(255, 255, 255, 0.03)' : `rgba(139, 92, 246, ${alpha})`,
                        border: isHovered ? '1.5px solid #22D3EE' : '1px solid rgba(255,255,255,0.04)',
                        boxShadow: isHovered ? '0 0 12px rgba(34, 211, 238, 0.5)' : 'none',
                        transform: isHovered ? 'scale(1.15)' : 'none',
                        zIndex: isHovered ? 10 : 1,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend & Hover Info */}
      <div className="flex items-center justify-between text-xs pt-2 border-t border-white/5">
        <div className="flex items-center gap-2 text-slate-400 text-[11px]">
          <span>Low Traffic</span>
          <div className="flex items-center gap-1">
            <span className="w-3.5 h-3.5 rounded bg-neon/10 border border-white/10" />
            <span className="w-3.5 h-3.5 rounded bg-neon/30 border border-white/10" />
            <span className="w-3.5 h-3.5 rounded bg-neon/60 border border-white/10" />
            <span className="w-3.5 h-3.5 rounded bg-neon/90 border border-white/10" />
            <span className="w-3.5 h-3.5 rounded bg-cyanAccent border border-white/10" />
          </div>
          <span>Peak Traffic</span>
        </div>

        {hoveredCell ? (
          <div className="text-white font-medium flex items-center gap-2">
            <span className="text-cyanAccent">{hoveredCell.day}</span>
            <span className="text-slate-400">at</span>
            <span className="text-neon">{hoveredCell.hour}:00</span>
            <span className="px-2 py-0.5 rounded bg-white/10 font-mono text-emeraldAccent">
              {hoveredCell.count.toLocaleString()} visits
            </span>
          </div>
        ) : (
          <span className="text-slate-400 text-[11px]">Hover over any cell to inspect exact visitor volume</span>
        )}
      </div>
    </div>
  );
};
