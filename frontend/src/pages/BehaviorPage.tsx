import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import { RadarChartWidget } from '../components/charts/RadarChartWidget';
import { GaugeMeter } from '../components/charts/GaugeMeter';
import {
  Activity,
  Compass,
  MousePointer,
  Clock,
  Sparkles,
  PieChart as PieIcon,
  ScatterChart as ScatterIcon,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const COLORS = ['#10B981', '#64748B'];

export const BehaviorPage: React.FC = () => {
  const { filters, refreshTrigger } = useAnalytics();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getBehavior(filters)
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="h-80 rounded-2xl bg-white/5" />
          <div className="h-80 rounded-2xl bg-white/5" />
          <div className="h-80 rounded-2xl bg-white/5" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header (Matching Blueprint 04: User Behavior Analysis) */}
      <div>
        <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
          User Behavior Analysis
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Evaluate user intent, scroll depth fidelity, click propensity, and engagement index.
        </p>
      </div>

      {/* Row 1: Radar Spider Chart & Engagement Gauge & Active vs Inactive */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Spider Chart (Inspired by Reference 5 & 7) */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-neon" />
              <span className="font-semibold text-sm text-white">Behavioral Radar Dimension</span>
            </div>
            <span className="text-xs text-neon font-semibold">Composite</span>
          </div>
          <RadarChartWidget data={data.radar} />
        </div>

        {/* Engagement Score Semicircular Gauge (Reference 4 style) */}
        <div className="p-5 rounded-2xl glass-panel flex flex-col justify-between items-center text-center">
          <div className="w-full flex items-center justify-between">
            <span className="font-semibold text-sm text-white">Engagement Score</span>
            <Sparkles className="w-4 h-4 text-cyanAccent" />
          </div>
          <GaugeMeter value={data.engagement_gauge} title="Engagement Score" subtitle="Composite User Index" />
          <p className="text-xs text-slate-400 px-4">
            Derived from scroll depth, interactive clicks, and multi-page journey traversal.
          </p>
        </div>

        {/* Active vs Inactive Users (Donut) */}
        <div className="p-5 rounded-2xl glass-panel space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm text-white">Active vs Bounced Ratio</span>
            <PieIcon className="w-4 h-4 text-emeraldAccent" />
          </div>
          <div className="h-52 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.active_vs_inactive}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                >
                  {data.active_vs_inactive.map((_: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131E35',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 text-xs">
            {data.active_vs_inactive.map((item: any, idx: number) => (
              <div key={item.name} className="flex justify-between items-center">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                  {item.name}
                </span>
                <span className="font-mono text-white font-bold">{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Session Duration Histogram & Scroll Depth Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Session Duration Histogram */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyanAccent" />
              <span className="font-semibold text-sm text-white">Session Duration Histogram</span>
            </div>
            <span className="text-xs text-slate-400">Bucketed Intervals</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.duration_histogram}>
                <XAxis dataKey="range" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131E35',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
                <Bar dataKey="count" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Scroll Depth Distribution */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-neon" />
              <span className="font-semibold text-sm text-white">Scroll Depth Percentiles</span>
            </div>
            <span className="text-xs text-neon font-semibold">Content Absorption</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.scroll_distribution}>
                <XAxis dataKey="depth" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131E35',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
                <Bar dataKey="count" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Scatter Plot of Pages per Session vs Duration */}
      <div className="p-5 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ScatterIcon className="w-4 h-4 text-cyanAccent" />
            <span className="font-semibold text-sm text-white">Session Correlation: Pages Explored vs Dwell Duration</span>
          </div>
          <span className="text-xs text-slate-400">Sample of 60 Individual Sessions</span>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <XAxis type="number" dataKey="pages" name="Pages Visited" stroke="#64748B" fontSize={11} unit=" pgs" />
              <YAxis type="number" dataKey="duration" name="Session Duration" stroke="#64748B" fontSize={11} unit="s" />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{
                  backgroundColor: '#131E35',
                  borderColor: 'rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: '#FFF',
                }}
              />
              <Scatter name="Sessions" data={data.scatter} fill="#22D3EE" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
