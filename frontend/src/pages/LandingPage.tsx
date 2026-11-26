import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LandingGlobeBackground } from '../components/backgrounds/LandingGlobeBackground';
import { api } from '../services/api';
import {
  Zap,
  ArrowRight,
  TrendingUp,
  GitFork,
  Activity,
  Filter,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  BarChart3,
  Globe2,
  Database,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const LandingPage: React.FC = () => {
  const [healthData, setHealthData] = useState<any>(null);

  useEffect(() => {
    api.getHealth()
      .then((data) => setHealthData(data))
      .catch(() => {});
  }, []);

  const sampleGrowthData = [
    { date: 'Oct 01', visitors: 1200, sessions: 1850 },
    { date: 'Oct 06', visitors: 1450, sessions: 2200 },
    { date: 'Oct 11', visitors: 1380, sessions: 2100 },
    { date: 'Oct 16', visitors: 1890, sessions: 2900 },
    { date: 'Oct 21', visitors: 2200, sessions: 3400 },
    { date: 'Oct 26', visitors: 2450, sessions: 3900 },
    { date: 'Oct 31', visitors: 2850, sessions: 4390 },
  ];

  return (
    <div className="relative min-h-screen text-slate-100 overflow-x-hidden">
      <LandingGlobeBackground />

      {/* Navigation Bar (Matching Blueprint 01) */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 border-b border-white/10 glass-panel px-6 lg:px-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-electric via-neon to-cyanAccent flex items-center justify-center shadow-glow-purple">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-extrabold text-xl tracking-wider text-white">
            Traffic<span className="text-cyanAccent">IQ</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link to="/" className="text-white hover:text-white transition-colors">Home</Link>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-neon to-purple-600 shadow-glow-purple hover:opacity-95 transition-all"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section (Matching Blueprint 01) */}
      <section className="pt-36 lg:pt-44 pb-20 px-6 max-w-7xl mx-auto text-center relative z-10">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon/15 border border-neon/30 text-xs font-semibold text-neon mb-6 shadow-glow-purple">
          <Sparkles className="w-3.5 h-3.5 text-cyanAccent" />
          <span>Real-Time Intelligence Platform • Task 3 Analytics</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl text-white tracking-tight max-w-4xl mx-auto leading-tight mb-4">
          Traffic<span className="text-cyanAccent">IQ</span>
        </h1>

        {/* Full Title */}
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-200 max-w-2xl mx-auto mb-2">
          Web Traffic & User Behavior Intelligence Platform
        </h2>

        {/* Tagline */}
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-10 font-light">
          Understand Traffic. Discover Behavior. Improve Engagement.
        </p>

        {/* Call-to-action buttons (Matching Blueprint: Explore Dashboard & Try Demo) */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <Link
            to="/dashboard"
            className="px-8 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-neon to-purple-600 shadow-glow-purple hover:scale-[1.02] transition-all flex items-center gap-2"
          >
            Explore Dashboard
          </Link>
          <Link
            to="/dataset"
            className="px-8 py-3.5 rounded-full text-sm font-semibold text-slate-200 glass-panel border border-white/20 hover:bg-white/10 hover:text-white transition-all"
          >
            Try Demo
          </Link>
        </div>

        {/* Floating KPI Cards Showcase (Reference 2 style) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16">
          <div className="p-4 rounded-2xl glass-panel text-left">
            <span className="text-[11px] text-slate-400 uppercase font-semibold">Active Dataset</span>
            <div className="text-xl font-bold font-display text-white mt-1">12,000</div>
            <span className="text-[11px] text-emeraldAccent font-semibold flex items-center gap-0.5 mt-0.5">
              <ArrowUpRight className="w-3 h-3" /> Synthetic Records
            </span>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-left">
            <span className="text-[11px] text-slate-400 uppercase font-semibold">Avg Session Duration</span>
            <div className="text-xl font-bold font-display text-white mt-1">142.8s</div>
            <span className="text-[11px] text-cyanAccent font-semibold flex items-center gap-0.5 mt-0.5">
              +14.2% engagement
            </span>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-left">
            <span className="text-[11px] text-slate-400 uppercase font-semibold">Sankey Transitions</span>
            <div className="text-xl font-bold font-display text-white mt-1">4,391</div>
            <span className="text-[11px] text-neon font-semibold flex items-center gap-0.5 mt-0.5">
              Multi-step sessions
            </span>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-left">
            <span className="text-[11px] text-slate-400 uppercase font-semibold">Conversion Rate</span>
            <div className="text-xl font-bold font-display text-white mt-1">4.62%</div>
            <span className="text-[11px] text-emeraldAccent font-semibold flex items-center gap-0.5 mt-0.5">
              +0.8% checkout opt
            </span>
          </div>
        </div>

        {/* Interactive Dashboard Preview Card (Reference 2 & 3 style) */}
        <div className="rounded-3xl glass-panel-glow p-4 sm:p-6 text-left max-w-5xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-coralAccent/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amberAccent/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emeraldAccent/80 inline-block" />
              <span className="text-xs font-mono text-slate-400 pl-2">trafficiq.internal/analytics/preview</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emeraldAccent animate-pulse" />
              <span className="text-xs text-emeraldAccent font-semibold">Live Traffic Engine</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Traffic Volume Over Time</span>
                <span className="text-xs text-slate-400">Past 30 Days</span>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sampleGrowthData}>
                    <defs>
                      <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.6}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.5}/>
                        <stop offset="95%" stopColor="#22D3EE" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="date" stroke="#64748B" fontSize={11} />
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
                    <Area type="monotone" dataKey="sessions" stroke="#22D3EE" strokeWidth={2} fillOpacity={1} fill="url(#colorSessions)" />
                    <Area type="monotone" dataKey="visitors" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#colorVisitors)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right Mini Funnel & Channel Snapshot */}
            <div className="space-y-4">
              <span className="text-sm font-semibold text-white block">Acquisition Channels</span>
              <div className="space-y-2 text-xs">
                {[
                  { name: 'Organic Search', pct: 38, count: '4,560' },
                  { name: 'Direct Access', pct: 24, count: '2,880' },
                  { name: 'Social Media', pct: 16, count: '1,920' },
                  { name: 'Referral Web', pct: 10, count: '1,200' },
                  { name: 'Paid Campaigns', pct: 7, count: '840' },
                ].map((ch) => (
                  <div key={ch.name} className="space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <span>{ch.name}</span>
                      <span className="font-mono text-cyanAccent">{ch.pct}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-electric to-cyanAccent rounded-full" style={{ width: `${ch.pct * 2}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto relative z-10 border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold text-cyanAccent uppercase tracking-widest">Enterprise Architecture</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2 mb-4">
            Built for Deep User Behavior Exploration
          </h2>
          <p className="text-slate-400 text-sm">
            Everything needed to identify drop-off points, analyze conversions, and optimize user experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl glass-panel space-y-3">
            <div className="w-10 h-10 rounded-xl bg-neon/20 border border-neon/30 flex items-center justify-center text-neon">
              <GitFork className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-lg text-white">User Journey Mapping</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Flagship Sankey flow visualization tracking page transitions, sequential exploration, and drop-off rates across 4,300+ sessions.
            </p>
            <Link to="/journeys" className="inline-flex items-center gap-1 text-xs text-cyanAccent font-semibold pt-2">
              Explore Journeys <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="p-6 rounded-2xl glass-panel space-y-3">
            <div className="w-10 h-10 rounded-xl bg-electric/20 border border-electric/30 flex items-center justify-center text-cyanAccent">
              <Filter className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-lg text-white">5-Stage Conversion Funnel</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Diagnose checkout abandonment, compute stage-by-stage drop-off percentages, and detect bottlenecks across mobile and desktop.
            </p>
            <Link to="/funnel" className="inline-flex items-center gap-1 text-xs text-cyanAccent font-semibold pt-2">
              View Funnels <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="p-6 rounded-2xl glass-panel space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emeraldAccent/20 border border-emeraldAccent/30 flex items-center justify-center text-emeraldAccent">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-lg text-white">Automated Smart Insights</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Anomaly detection, high bounce alerts, and data-driven recommendations generated directly from live mathematical calculations.
            </p>
            <Link to="/insights" className="inline-flex items-center gap-1 text-xs text-cyanAccent font-semibold pt-2">
              Read Insights <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 glass-panel py-12 px-6 lg:px-16 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-electric via-neon to-cyanAccent flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-white tracking-wider">TrafficIQ Platform</span>
          </div>
          <div className="text-xs text-slate-400 text-center md:text-right">
            <span>Data Analytics Internship – Task 3 • Production Ready Architecture</span>
            <p className="text-[11px] text-slate-400 mt-0.5">Synthetic Demonstration Dataset (10,000+ Events)</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
