import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import {
  Smartphone,
  Monitor,
  Tablet,
  Globe,
  Sliders,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const COLORS = ['#2563EB', '#8B5CF6', '#22D3EE', '#10B981', '#F59E0B'];

export const DevicesPage: React.FC = () => {
  const { filters, refreshTrigger } = useAnalytics();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getDevices(filters)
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
      {/* Header (Matching Blueprint 08: Device & Browser Analytics) */}
      <div>
        <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
          Device & Browser Analytics
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Form factor distribution, operating systems, viewport resolutions, and platform bounce benchmarks.
        </p>
      </div>

      {/* Row 1: Device Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.devices.map((dev: any) => (
          <div key={dev.device} className="p-5 rounded-2xl glass-panel space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white flex items-center gap-2">
                {dev.device === 'Mobile' ? (
                  <Smartphone className="w-4 h-4 text-cyanAccent" />
                ) : dev.device === 'Tablet' ? (
                  <Tablet className="w-4 h-4 text-neon" />
                ) : (
                  <Monitor className="w-4 h-4 text-electric" />
                )}
                {dev.device}
              </span>
              <span className="text-xs font-mono text-cyanAccent font-bold">{dev.sessions.toLocaleString()} sessions</span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-center text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block">Bounce Rate</span>
                <span className="font-bold text-white font-mono mt-0.5 block">{dev.bounce_rate}%</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Conv. Rate</span>
                <span className="font-bold text-emeraldAccent font-mono mt-0.5 block">{dev.conversion_rate}%</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Avg Duration</span>
                <span className="font-bold text-slate-200 font-mono mt-0.5 block">{dev.avg_duration}s</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Row 2: Browser Usage & OS Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Browser Usage */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-cyanAccent" />
              <span className="font-semibold text-sm text-white">Browser Usage</span>
            </div>
            <span className="text-xs text-slate-400">Sessions</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={data.browsers} margin={{ left: 10, right: 20 }}>
                <XAxis type="number" stroke="#64748B" fontSize={10} />
                <YAxis dataKey="browser" type="category" stroke="#64748B" fontSize={11} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131E35',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
                <Bar dataKey="sessions" fill="#2563EB" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Operating System Distribution */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-neon" />
              <span className="font-semibold text-sm text-white">Operating System Share</span>
            </div>
            <span className="text-xs text-neon font-semibold">OS Distribution</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.operating_systems}>
                <XAxis dataKey="operating_system" stroke="#64748B" fontSize={11} />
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
                <Bar dataKey="sessions" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Screen Resolutions & UX Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Screen Resolution Distribution */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <span className="font-semibold text-sm text-white block">Top Screen Resolutions</span>
          <div className="space-y-2">
            {data.resolutions.map((res: any) => (
              <div key={res.resolution} className="p-2.5 rounded-xl bg-navy-800/60 border border-white/5 flex items-center justify-between text-xs">
                <span className="font-mono text-cyanAccent font-semibold">{res.resolution}</span>
                <span className="font-mono text-white font-bold">{res.sessions.toLocaleString()} sessions</span>
              </div>
            ))}
          </div>
        </div>

        {/* Usability & Optimization Recommendations */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center gap-2 text-cyanAccent">
            <AlertCircle className="w-4 h-4" />
            <span className="font-semibold text-sm text-white">Hardware Usability Recommendations</span>
          </div>
          <div className="space-y-3">
            {data.recommendations.map((rec: string, idx: number) => (
              <div key={idx} className="p-3 rounded-xl bg-navy-800/80 border border-white/5 flex items-start gap-3 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emeraldAccent shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">{rec}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
