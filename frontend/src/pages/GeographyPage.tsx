import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import { WorldMap } from '../components/charts/WorldMap';
import {
  Globe2,
  MapPin,
  Award,
  TrendingUp,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const GeographyPage: React.FC = () => {
  const { filters, refreshTrigger } = useAnalytics();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getGeography(filters)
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
        <div className="h-[420px] rounded-2xl bg-white/5" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header (Matching Blueprint 09: Geographic Analytics) */}
      <div>
        <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
          Geographic Analytics
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Worldwide distribution, coordinates hotspots, country conversion rates, and metropolitan density.
        </p>
      </div>

      {/* Main Interactive World Map & Hotspots (Inspired by Reference 8) */}
      <div className="p-6 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Globe2 className="w-5 h-5 text-cyanAccent" />
            <span className="font-semibold text-white text-base">Global Visitor Coordinates & Density Hotspots</span>
          </div>
          <span className="text-xs text-slate-400 font-mono">10 Primary International Hubs</span>
        </div>

        <WorldMap hotspots={data.hotspots} countries={data.countries} />
      </div>

      {/* Row 2: Country Conversion Rate & Top Metropolitan Cities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Country Conversion Rate */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-emeraldAccent" />
              <span className="font-semibold text-sm text-white">Country Conversion Efficiency</span>
            </div>
            <span className="text-xs text-emeraldAccent font-semibold">Conversion %</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.countries.slice(0, 7)}>
                <XAxis dataKey="country" stroke="#64748B" fontSize={10} angle={-15} textAnchor="end" height={45} />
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

        {/* Top Metropolitan Cities Table */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyanAccent" />
              <span className="font-semibold text-sm text-white">Top Metropolitan Cities</span>
            </div>
            <span className="text-xs text-slate-400">Sessions</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
                  <th className="py-2.5 px-3">City</th>
                  <th className="py-2.5 px-3">Country</th>
                  <th className="py-2.5 px-3">Sessions</th>
                  <th className="py-2.5 px-3 text-right">Conversions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.cities.slice(0, 6).map((c: any, idx: number) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{c.city}</td>
                    <td className="py-2.5 px-3 text-slate-400">{c.country}</td>
                    <td className="py-2.5 px-3 font-mono text-cyanAccent font-bold">{c.sessions.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-right font-mono text-emeraldAccent font-semibold">{c.conversions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
