import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import { ActivityHeatmap } from '../components/charts/ActivityHeatmap';
import {
  Flame,
  MousePointer,
  Clock,
  Sparkles,
} from 'lucide-react';

export const HeatmapPage: React.FC = () => {
  const { filters, refreshTrigger } = useAnalytics();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getHeatmap(filters)
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [filters, refreshTrigger]);

  if (loading || !data) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-64 bg-white/10 rounded-xl" />
        <div className="h-96 rounded-2xl bg-white/5" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header (Matching Blueprint 10: Heatmap Analysis) */}
      <div>
        <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
          Heatmap Analysis
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          7x24 Day vs Hour traffic matrix, peak event windows, and coordinate click density.
        </p>
      </div>

      {/* Main 7x24 Heatmap Matrix Component (Inspired by Reference 4 - Insighta) */}
      <div className="p-6 rounded-2xl glass-panel space-y-4">
        <ActivityHeatmap
          matrix={data.matrix}
          peakHour={data.peak_hour}
          peakCount={data.peak_count}
        />
      </div>

      {/* Row 2: Coordinate Click Density Visualization */}
      <div className="p-5 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MousePointer className="w-4 h-4 text-cyanAccent" />
            <span className="font-semibold text-sm text-white">Viewport Click Density Coordinate Sample</span>
          </div>
          <span className="text-xs text-slate-400">Sample of 100 User Clicks</span>
        </div>

        {/* Viewport Simulation Box */}
        <div className="relative w-full h-80 rounded-2xl bg-navy-950 border border-white/10 overflow-hidden flex items-center justify-center">
          {/* Wireframe Header */}
          <div className="absolute top-0 left-0 right-0 h-10 border-b border-white/10 bg-navy-900/60 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
            </div>
            <span className="text-[10px] font-mono text-slate-500">Synthetic Viewport Canvas (1440x900 Normalized)</span>
          </div>

          {/* Wireframe Hero blocks */}
          <div className="absolute top-16 left-12 right-12 h-20 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center">
            <span className="text-xs text-slate-600 font-mono">Hero Navigation & Primary CTA Zone</span>
          </div>

          <div className="absolute top-40 left-12 w-64 h-28 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center">
            <span className="text-xs text-slate-600 font-mono">Product Cards Zone</span>
          </div>

          {/* Glowing click coordinates */}
          {data.click_sample.map((pt: any, idx: number) => {
            const leftPct = Math.min(95, Math.max(5, (pt.click_x / pt.screen_width) * 100));
            const topPct = Math.min(90, Math.max(15, (pt.click_y / pt.screen_height) * 100));

            return (
              <div
                key={idx}
                className="absolute w-4 h-4 rounded-full bg-cyanAccent/60 blur-[2px] border border-white hover:scale-150 transition-transform cursor-pointer"
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                }}
                title={`Clicked at (${pt.click_x}, ${pt.click_y}) on ${pt.page_url}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
