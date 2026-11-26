import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import {
  Share2,
  PieChart as PieIcon,
  Layers,
  Award,
  ExternalLink,
  TrendingUp,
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
  Treemap,
} from 'recharts';

const COLORS = ['#2563EB', '#8B5CF6', '#22D3EE', '#10B981', '#F59E0B', '#F43F5E', '#64748B'];

export const SourcesPage: React.FC = () => {
  const { filters, refreshTrigger } = useAnalytics();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getSources(filters)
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-80 rounded-2xl bg-white/5" />
          <div className="h-80 rounded-2xl bg-white/5" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header (Matching Blueprint 07: Traffic Source Analytics) */}
      <div>
        <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
          Traffic Source Analytics
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Channel volume, acquisition shares, conversion effectiveness, and referral domain rankings.
        </p>
      </div>

      {/* Row 1: Source Donut & Source Conversion Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Source Distribution Donut */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-neon" />
              <span className="font-semibold text-sm text-white">Acquisition Share by Channel</span>
            </div>
            <span className="text-xs text-slate-400">Total Sessions</span>
          </div>

          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.sources}
                  dataKey="sessions"
                  nameKey="traffic_source"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={4}
                >
                  {data.sources.map((_: any, index: number) => (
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

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs pt-2 border-t border-white/5">
            {data.sources.map((s: any, idx: number) => (
              <div key={s.traffic_source} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-slate-300 truncate">{s.traffic_source}:</span>
                <span className="font-semibold text-white ml-auto">{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Source-wise Conversion Rate */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-emeraldAccent" />
              <span className="font-semibold text-sm text-white">Conversion Rate by Source Channel</span>
            </div>
            <span className="text-xs text-emeraldAccent font-semibold">Quality Index</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.sources}>
                <XAxis dataKey="traffic_source" stroke="#64748B" fontSize={10} angle={-15} textAnchor="end" height={45} />
                <YAxis stroke="#64748B" fontSize={10} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131E35',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
                <Bar dataKey="conversion_rate" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Referral Website Ranking Table */}
      <div className="p-5 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ExternalLink className="w-4 h-4 text-cyanAccent" />
            <span className="font-semibold text-sm text-white">Top Referring Domains</span>
          </div>
          <span className="text-xs text-slate-400">Inbound Links & Conversions</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
                <th className="py-2.5 px-3">Referrer Domain</th>
                <th className="py-2.5 px-3">Sessions</th>
                <th className="py-2.5 px-3">Visitors</th>
                <th className="py-2.5 px-3">Conversions</th>
                <th className="py-2.5 px-3 text-right">Conversion Contribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {data.referrals.map((ref: any, idx: number) => {
                const convRate = ((ref.conversions / (ref.sessions || 1)) * 100).toFixed(1);
                return (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-medium text-white flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent" />
                      {ref.referrer}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-cyanAccent font-bold">{ref.sessions.toLocaleString()}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-300">{ref.visitors.toLocaleString()}</td>
                    <td className="py-2.5 px-3 font-mono text-emeraldAccent font-semibold">{ref.conversions}</td>
                    <td className="py-2.5 px-3 text-right">
                      <span className="px-2 py-0.5 rounded bg-emeraldAccent/15 text-emeraldAccent font-mono font-bold">
                        {convRate}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
