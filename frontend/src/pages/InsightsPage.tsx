import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import {
  Sparkles,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  TrendingUp,
  Activity,
  Layers,
  ArrowRight,
} from 'lucide-react';

export const InsightsPage: React.FC = () => {
  const { filters, refreshTrigger } = useAnalytics();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getInsights(filters)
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-44 rounded-2xl bg-white/5" />
          <div className="h-44 rounded-2xl bg-white/5" />
          <div className="h-44 rounded-2xl bg-white/5" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header (Matching Blueprint 12: Smart Insights & Recommendations) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
              Smart Insights & Recommendations
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-neon/30 border border-neon/50 text-[11px] font-bold text-neon uppercase">
              Heuristic Engine
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Automated mathematical anomaly detection, drop-off diagnostics, and prioritized actionable advice.
          </p>
        </div>
      </div>

      {/* Row 1: Priority Matrix Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {data.priority_matrix.map((p: any) => (
          <div key={p.priority} className="p-4 rounded-2xl glass-panel space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {p.priority} Priority Insights
              </span>
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  p.priority === 'High'
                    ? 'bg-coralAccent shadow-glow-purple'
                    : p.priority === 'Medium'
                    ? 'bg-amberAccent'
                    : 'bg-cyanAccent'
                }`}
              />
            </div>
            <div className="text-3xl font-bold font-display text-white">{p.count}</div>
            <span className="text-[11px] text-slate-400 block">Actions require attention</span>
          </div>
        ))}
      </div>

      {/* Main Dynamic Insights Stream (Matching Reference 4 - Insighta purple gradient card) */}
      <div className="space-y-4">
        <span className="text-sm font-semibold text-white block">Detected Actionable Recommendations</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.insights.map((ins: any) => {
            const isHigh = ins.priority === 'High';
            const isMedium = ins.priority === 'Medium';

            return (
              <div
                key={ins.id}
                className={`p-5 rounded-2xl glass-panel relative overflow-hidden transition-all duration-300 hover:border-white/20 ${
                  isHigh ? 'border-coralAccent/30' : isMedium ? 'border-amberAccent/30' : 'border-cyanAccent/30'
                }`}
              >
                {/* Header row */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      isHigh
                        ? 'bg-coralAccent/20 text-coralAccent border border-coralAccent/30'
                        : isMedium
                        ? 'bg-amberAccent/20 text-amberAccent border border-amberAccent/30'
                        : 'bg-cyanAccent/20 text-cyanAccent border border-cyanAccent/30'
                    }`}
                  >
                    {ins.priority} Priority
                  </span>
                  <span className="font-mono text-xs font-semibold text-white px-2 py-0.5 rounded bg-white/10">
                    {ins.metric}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-white text-base mb-1.5 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-cyanAccent shrink-0" />
                  {ins.title}
                </h3>

                {/* Explanation */}
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {ins.explanation}
                </p>

                {/* Affected & Suggested Action Box */}
                <div className="p-3 rounded-xl bg-navy-800/80 border border-white/5 space-y-1.5 text-xs">
                  <div className="text-slate-400 text-[11px]">
                    <span className="font-semibold text-slate-200">Affected Target:</span> {ins.affected}
                  </div>
                  <div className="text-emeraldAccent text-xs flex items-start gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{ins.action}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 3: Traffic Anomaly Detection Timeline */}
      <div className="p-5 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyanAccent" />
            <span className="font-semibold text-sm text-white">Statistical Anomaly Log</span>
          </div>
          <span className="text-xs text-slate-400">Z-score Threshold |Z| &gt; 1.6</span>
        </div>

        {data.anomalies.length === 0 ? (
          <div className="text-xs text-slate-400 py-4 text-center">
            No statistical outliers detected within the current filtered timeframe.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {data.anomalies.map((anom: any, idx: number) => (
              <div key={idx} className="p-3 rounded-xl bg-navy-800/60 border border-white/5 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-cyanAccent font-semibold">{anom.date}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    anom.type === 'Spike' ? 'bg-emeraldAccent/20 text-emeraldAccent' : 'bg-coralAccent/20 text-coralAccent'
                  }`}>
                    {anom.type}
                  </span>
                </div>
                <div className="font-display font-bold text-lg text-white">
                  {anom.count.toLocaleString()} <span className="text-xs font-normal text-slate-400">events</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">
                  Z-Score: {anom.z_score}σ
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
