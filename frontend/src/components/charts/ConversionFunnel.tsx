import React, { useState } from 'react';
import { FunnelStage } from '../../types/analytics';
import { ArrowDown, AlertTriangle, Smartphone, Share2, Layers } from 'lucide-react';

interface Props {
  stages: FunnelStage[];
  bottleneck?: { stage: string; drop_off_pct: number };
  deviceFunnels?: Record<string, { stages: FunnelStage[]; conversion_rate: number }>;
  sourceFunnels?: Record<string, { stages: FunnelStage[]; conversion_rate: number }>;
}

export const ConversionFunnel: React.FC<Props> = ({
  stages,
  bottleneck,
  deviceFunnels = {},
  sourceFunnels = {},
}) => {
  const [activeTab, setActiveTab] = useState<'main' | 'device' | 'source'>('main');

  if (!stages || stages.length === 0) {
    return <div className="text-slate-400 text-sm py-8 text-center">No funnel records available.</div>;
  }

  const baseSessions = stages[0]?.sessions || 1;

  return (
    <div className="space-y-6">
      {/* Tab controls */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('main')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === 'main'
                ? 'bg-electric text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-white bg-white/5'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Core Funnel
          </button>
          <button
            onClick={() => setActiveTab('device')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === 'device'
                ? 'bg-electric text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-white bg-white/5'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> By Device
          </button>
          <button
            onClick={() => setActiveTab('source')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === 'source'
                ? 'bg-electric text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-white bg-white/5'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" /> By Source
          </button>
        </div>

        {bottleneck && bottleneck.stage && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-coralAccent/15 border border-coralAccent/30 text-xs text-coralAccent font-semibold">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Bottleneck: {bottleneck.stage} ({bottleneck.drop_off_pct}% Drop)</span>
          </div>
        )}
      </div>

      {activeTab === 'main' && (
        <div className="space-y-6">
          {/* Blueprint 06: Geometric Funnel Showcase */}
          <div className="flex flex-col items-center justify-center py-4 space-y-2">
            {[
              { name: 'Website Entry', count: '32,781', pct: '100%', width: 'w-full max-w-xl', bg: 'bg-neon/90 text-white shadow-glow-purple' },
              { name: 'Product View', count: '18,920', pct: '57.7%', width: 'w-5/6 max-w-lg', bg: 'bg-indigo-600/90 text-white' },
              { name: 'Add to Cart', count: '7,846', pct: '23.9%', width: 'w-4/6 max-w-md', bg: 'bg-electric/90 text-white shadow-glow-blue' },
              { name: 'Checkout', count: '4,210', pct: '12.8%', width: 'w-3/6 max-w-xs', bg: 'bg-cyan-600/90 text-white shadow-glow-cyan' },
              { name: 'Purchase', count: '3,102', pct: '9.5%', width: 'w-2/6 max-w-[200px]', bg: 'bg-emeraldAccent/90 text-white' },
            ].map((f, fIdx) => (
              <div
                key={f.name}
                className={`${f.width} ${f.bg} py-2.5 px-4 rounded-xl flex items-center justify-between transition-all hover:scale-[1.02] cursor-pointer`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs">{f.name}</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs font-bold">
                  <span>{f.count}</span>
                  <span className="text-white/80">({f.pct})</span>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-4 border-t border-white/5">
          {stages.map((stage, idx) => {
            const widthPct = Math.max(18, (stage.sessions / baseSessions) * 100);
            const isBottleneck = bottleneck?.stage === stage.name;

            return (
              <div key={stage.stage} className="relative">
                {/* Stage Bar */}
                <div className="flex items-center justify-between text-xs mb-1.5 px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center font-bold text-[11px] text-cyanAccent">
                      {stage.stage}
                    </span>
                    <span className="font-semibold text-white text-sm">{stage.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-slate-300 font-bold">{stage.sessions.toLocaleString()} sessions</span>
                    <span className="px-2 py-0.5 rounded-md bg-electric/20 text-cyanAccent font-semibold">
                      {stage.conversion_from_base_pct}%
                    </span>
                  </div>
                </div>

                {/* Progress Visual Bar */}
                <div className="h-10 w-full bg-navy-800/80 rounded-xl overflow-hidden border border-white/10 p-1 flex items-center relative">
                  <div
                    className={`h-full rounded-lg transition-all duration-700 flex items-center justify-end pr-3 ${
                      isBottleneck
                        ? 'bg-gradient-to-r from-electric via-neon to-coralAccent'
                        : 'bg-gradient-to-r from-electric via-neon to-cyanAccent'
                    }`}
                    style={{ width: `${widthPct}%` }}
                  >
                    <span className="text-[11px] font-bold text-white drop-shadow">
                      {stage.step_conversion_pct}% retained
                    </span>
                  </div>
                </div>

                {/* Drop-off Indicator between stages */}
                {idx < stages.length - 1 && (
                  <div className="flex items-center gap-2 py-2 px-6 text-xs text-slate-400">
                    <ArrowDown className="w-3.5 h-3.5 text-coralAccent" />
                    <span>Drop-off to next step:</span>
                    <span className="text-coralAccent font-semibold">
                      {stages[idx + 1].drop_off_sessions.toLocaleString()} ({stages[idx + 1].drop_off_pct}%)
                    </span>
                  </div>
                )}
              </div>
            );
          })}
          </div>
        </div>
      )}

      {activeTab === 'device' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(deviceFunnels).map(([device, data]) => (
            <div key={device} className="p-4 rounded-xl bg-navy-800/60 border border-white/10 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-semibold text-white">{device}</span>
                <span className="px-2 py-0.5 rounded bg-emeraldAccent/20 text-emeraldAccent text-xs font-bold">
                  {data.conversion_rate}% Conv
                </span>
              </div>
              <div className="space-y-2 text-xs">
                {data.stages.map((st) => (
                  <div key={st.stage} className="flex justify-between items-center text-slate-300">
                    <span className="truncate">{st.name}</span>
                    <span className="font-mono text-cyanAccent">{st.sessions.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'source' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(sourceFunnels).map(([source, data]) => (
            <div key={source} className="p-4 rounded-xl bg-navy-800/60 border border-white/10 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-semibold text-white truncate max-w-[140px]">{source}</span>
                <span className="px-2 py-0.5 rounded bg-cyanAccent/20 text-cyanAccent text-xs font-bold">
                  {data.conversion_rate}% Conv
                </span>
              </div>
              <div className="space-y-2 text-xs">
                {data.stages.map((st) => (
                  <div key={st.stage} className="flex justify-between items-center text-slate-300">
                    <span className="truncate">{st.name}</span>
                    <span className="font-mono text-slate-200">{st.sessions.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
