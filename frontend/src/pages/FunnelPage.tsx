import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import { FunnelData } from '../types/analytics';
import { ConversionFunnel } from '../components/charts/ConversionFunnel';
import {
  Filter,
  TrendingUp,
  AlertTriangle,
  Award,
  Layers,
  ArrowDown,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const FunnelPage: React.FC = () => {
  const { filters, refreshTrigger } = useAnalytics();
  const [data, setData] = useState<FunnelData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getFunnel(filters)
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
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
              Conversion Funnel Diagnostics
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-electric/20 border border-cyanAccent/40 text-[11px] font-bold text-cyanAccent uppercase">
              5-Stage Architecture
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Track user progression from Website Entry to Verified Purchase Confirmation.
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl glass-panel border border-emeraldAccent/30">
          <Award className="w-4 h-4 text-emeraldAccent" />
          <span className="text-xs text-slate-300">Overall Conversion:</span>
          <span className="text-sm font-bold font-mono text-emeraldAccent">{data.overall_conversion_rate}%</span>
        </div>
      </div>

      {/* Main Funnel Visualization Component */}
      <div className="p-6 rounded-2xl glass-panel space-y-4">
        <ConversionFunnel
          stages={data.stages}
          bottleneck={data.bottleneck}
          deviceFunnels={data.device_funnels}
          sourceFunnels={data.source_funnels}
        />
      </div>

      {/* Row 2: Daily Conversion Trend */}
      <div className="p-5 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyanAccent" />
            <span className="font-semibold text-sm text-white">Daily Conversion Rate Trend</span>
          </div>
          <span className="text-xs text-cyanAccent font-semibold">Temporal Conversion %</span>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.daily_trend}>
              <XAxis dataKey="date" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#131E35',
                  borderColor: 'rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: '#FFF',
                }}
              />
              <Line type="monotone" dataKey="conversion_rate" name="Conversion Rate" stroke="#10B981" strokeWidth={2.5} dot={{ r: 3, fill: '#10B981' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
