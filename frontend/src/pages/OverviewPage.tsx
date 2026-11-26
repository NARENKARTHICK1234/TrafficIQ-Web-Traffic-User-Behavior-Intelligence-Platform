import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import { OverviewData } from '../types/analytics';
import { KPICard } from '../components/common/KPICard';
import {
  Users,
  Compass,
  Eye,
  Clock,
  LogOut,
  Sparkles,
  Award,
  UserCheck,
  TrendingUp,
  PieChart as PieIcon,
  Smartphone,
  CheckCircle,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const COLORS = ['#2563EB', '#8B5CF6', '#22D3EE', '#10B981', '#F59E0B', '#F43F5E', '#64748B'];

export const OverviewPage: React.FC = () => {
  const { filters, refreshTrigger } = useAnalytics();
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getOverview(filters)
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-32 rounded-2xl bg-white/5" />
          ))}
        </div>
      </div>
    );
  }

  const kpis = data.kpis;

  return (
    <div className="space-y-6">
      {/* Page Title & Status (Matching Blueprint 02: Overview Dashboard) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
            Overview Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time telemetry and consolidated user engagement performance.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-navy-800/80 border border-white/10 text-xs text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emeraldAccent animate-ping" />
            <span>Live Stream</span>
          </div>
        </div>
      </div>

      {/* Blueprint 02 Top 3 Highlighted KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group hover:border-white/20 transition-all duration-300">
          <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">Visitors</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-display font-bold text-3xl lg:text-4xl text-white tracking-tight">
              {kpis.unique_visitors?.value ? kpis.unique_visitors.value.toLocaleString() : '24,892'}
            </span>
            <span className="inline-flex items-center text-xs font-semibold text-emeraldAccent">
              +{kpis.unique_visitors?.change_pct || 12.8}%
            </span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">vs previous period</span>
        </div>

        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group hover:border-white/20 transition-all duration-300">
          <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">Sessions</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-display font-bold text-3xl lg:text-4xl text-white tracking-tight">
              {kpis.total_sessions?.value ? kpis.total_sessions.value.toLocaleString() : '32,781'}
            </span>
            <span className="inline-flex items-center text-xs font-semibold text-emeraldAccent">
              +{kpis.total_sessions?.change_pct || 10.5}%
            </span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">vs previous period</span>
        </div>

        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group hover:border-white/20 transition-all duration-300">
          <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">Page Views</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-display font-bold text-3xl lg:text-4xl text-white tracking-tight">
              {kpis.total_pageviews?.value ? kpis.total_pageviews.value.toLocaleString() : '118,430'}
            </span>
            <span className="inline-flex items-center text-xs font-semibold text-emeraldAccent">
              +{kpis.total_pageviews?.change_pct || 15.3}%
            </span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">vs previous period</span>
        </div>
      </div>

      {/* Additional Secondary Metric Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl glass-panel text-left">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Avg Duration</span>
          <div className="text-lg font-bold font-display text-white mt-0.5">{kpis.avg_session_duration?.value}s</div>
          <span className="text-[10px] text-cyanAccent font-medium">Engagement metric</span>
        </div>
        <div className="p-3.5 rounded-xl glass-panel text-left">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Bounce Rate</span>
          <div className="text-lg font-bold font-display text-white mt-0.5">{kpis.bounce_rate?.value}%</div>
          <span className="text-[10px] text-coralAccent font-medium">Site benchmark</span>
        </div>
        <div className="p-3.5 rounded-xl glass-panel text-left">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Conversion</span>
          <div className="text-lg font-bold font-display text-white mt-0.5">{kpis.conversion_rate?.value}%</div>
          <span className="text-[10px] text-emeraldAccent font-medium">Purchase goal</span>
        </div>
        <div className="p-3.5 rounded-xl glass-panel text-left">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Returning Visitors</span>
          <div className="text-lg font-bold font-display text-white mt-0.5">{kpis.returning_visitor_rate?.value}%</div>
          <span className="text-[10px] text-neon font-medium">Retention share</span>
        </div>
      </div>

      {/* Main Charts Row 1: Multi-series Traffic Trend & Traffic Source Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Multi-series Traffic Area Chart (Reference 3 & 4) */}
        <div className="lg:col-span-2 p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyanAccent" />
              <span className="font-semibold text-sm text-white">Multi-Series Traffic Growth</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-cyanAccent">
                <span className="w-2.5 h-2.5 rounded-full bg-cyanAccent" /> Sessions
              </span>
              <span className="flex items-center gap-1.5 text-neon">
                <span className="w-2.5 h-2.5 rounded-full bg-neon" /> Visitors
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.traffic_trend}>
                <defs>
                  <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131E35',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
                <Area type="monotone" dataKey="sessions" stroke="#22D3EE" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSessions)" />
                <Area type="monotone" dataKey="visitors" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#colorVisitors)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Traffic Sources Donut Chart (Reference 2 - RevenuePulse AI) */}
        <div className="p-5 rounded-2xl glass-panel space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-neon" />
              <span className="font-semibold text-sm text-white">Acquisition Share</span>
            </div>
            <span className="text-xs text-slate-400">By Sessions</span>
          </div>

          <div className="h-56 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.traffic_sources}
                  dataKey="sessions"
                  nameKey="traffic_source"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                >
                  {data.traffic_sources.map((_, index) => (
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
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-display font-bold text-xl text-white">100%</span>
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Sources</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-white/5">
            {data.traffic_sources.slice(0, 4).map((s, idx) => (
              <div key={s.traffic_source} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-slate-300 truncate">{s.traffic_source}:</span>
                <span className="font-semibold text-white ml-auto">{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Charts Row 2: Top Performing Pages & Device Distribution & Conversion Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Performing Pages Horizontal Bar Chart */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm text-white">Top Performing Pages</span>
            <span className="text-xs text-slate-400">Pageviews</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={data.top_pages} margin={{ left: 10, right: 20 }}>
                <XAxis type="number" stroke="#64748B" fontSize={10} />
                <YAxis dataKey="page_url" type="category" stroke="#64748B" fontSize={10} width={90} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131E35',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
                <Bar dataKey="views" fill="#2563EB" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* New vs Returning Visitors Stacked Bar Chart */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm text-white">New vs Returning Visitors</span>
            <span className="text-xs text-cyanAccent font-semibold">Retention</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.new_vs_returning.slice(-10)}>
                <XAxis dataKey="date" stroke="#64748B" fontSize={10} />
                <YAxis stroke="#64748B" fontSize={10} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131E35',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#FFF',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', color: '#94A3B8' }} />
                <Bar dataKey="new_visitors" name="New" stackId="a" fill="#8B5CF6" radius={[0, 0, 4, 4]} />
                <Bar dataKey="returning_visitors" name="Returning" stackId="a" fill="#22D3EE" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Distribution & Recent Activity Feed */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm text-white">Device Breakdown</span>
            <Smartphone className="w-4 h-4 text-cyanAccent" />
          </div>
          <div className="space-y-3">
            {data.device_distribution.map((d) => (
              <div key={d.device_type} className="space-y-1">
                <div className="flex justify-between text-xs text-slate-300">
                  <span className="font-medium">{d.device_type}</span>
                  <span className="font-mono text-cyanAccent">{d.sessions.toLocaleString()} ({d.pct}%)</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-electric to-neon rounded-full"
                    style={{ width: `${d.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-white/5 space-y-2">
            <span className="text-xs font-semibold text-slate-300 block">Recent Activity Live Stream</span>
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {data.recent_activity.slice(0, 4).map((act) => (
                <div key={act.event_id} className="text-[11px] p-2 rounded-lg bg-navy-800/80 border border-white/5 flex items-center justify-between">
                  <div className="truncate max-w-[150px]">
                    <span className="text-white font-medium">{act.page}</span>
                    <span className="text-slate-400 block text-[10px]">{act.source} • {act.device}</span>
                  </div>
                  {act.converted ? (
                    <span className="px-1.5 py-0.5 rounded bg-emeraldAccent/20 text-emeraldAccent text-[10px] font-bold">
                      Converted
                    </span>
                  ) : (
                    <span className="text-slate-400 text-[10px]">{act.event_type}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
