import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import { JourneyData } from '../types/analytics';
import { SankeyDiagram } from '../components/charts/SankeyDiagram';
import {
  GitFork,
  ArrowRight,
  LogIn,
  LogOut,
  AlertOctagon,
  Eye,
  Search,
  CheckCircle,
  XCircle,
} from 'lucide-react';

export const JourneysPage: React.FC = () => {
  const { filters, refreshTrigger } = useAnalytics();
  const [data, setData] = useState<JourneyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState<any>(null);

  useEffect(() => {
    setLoading(true);
    api.getJourneys(filters)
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
        <div className="h-[480px] rounded-2xl bg-white/5" />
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
              User Journey Mapping
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-neon/30 border border-neon/50 text-[11px] font-bold text-neon uppercase tracking-wider">
              Flagship Intelligence
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Granular multi-stage transition flows mapped across {data.total_sessions_analyzed?.toLocaleString()} recorded sessions.
          </p>
        </div>
      </div>

      {/* Main Flagship Interactive Sankey Diagram */}
      <div className="p-6 rounded-2xl glass-panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <GitFork className="w-5 h-5 text-cyanAccent" />
            <span className="font-semibold text-base text-white">Interactive Stage Flow ribbons</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-cyanAccent">
              <span className="w-2.5 h-2.5 rounded-full bg-cyanAccent" /> Progressive Transition
            </span>
            <span className="flex items-center gap-1.5 text-coralAccent">
              <span className="w-2.5 h-2.5 rounded-full bg-coralAccent" /> Journey Drop-off / Exit
            </span>
          </div>
        </div>

        <SankeyDiagram
          nodes={data.nodes}
          links={data.links}
          totalSessions={data.total_sessions_analyzed}
        />
      </div>

      {/* Row 2: Top Complete Navigation Paths & High Drop-off Pages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Navigation Paths */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm text-white">Most Common Complete Paths</span>
            <span className="text-xs text-cyanAccent font-semibold">Frequency</span>
          </div>
          <div className="space-y-2.5">
            {data.top_paths.map((p, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-navy-800/60 border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-cyanAccent font-semibold truncate max-w-[320px]">
                    {p.path}
                  </span>
                  <span className="font-mono text-white font-bold">{p.count} sessions ({p.pct}%)</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-electric to-neon rounded-full" style={{ width: `${p.pct * 4}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* High Drop-off Pages */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-coralAccent" />
              <span className="font-semibold text-sm text-white">Critical Drop-off Pages</span>
            </div>
            <span className="text-xs text-coralAccent font-semibold">Exit Intensity</span>
          </div>
          <div className="space-y-2.5">
            {data.drop_off_pages.map((p) => (
              <div key={p.page} className="p-3 rounded-xl bg-navy-800/60 border border-white/5 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-white block">{p.page}</span>
                  <span className="text-slate-400 text-[11px]">{p.visits.toLocaleString()} visits • {p.exits.toLocaleString()} exits</span>
                </div>
                <div className="text-right">
                  <span className="px-2 py-0.5 rounded-md bg-coralAccent/15 text-coralAccent font-bold">
                    {p.drop_off_rate}% Exit Rate
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Entry vs Exit Page Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Entry Pages */}
        <div className="p-5 rounded-2xl glass-panel space-y-3">
          <div className="flex items-center gap-2 text-cyanAccent">
            <LogIn className="w-4 h-4" />
            <span className="font-semibold text-sm text-white">Primary Entry Pages</span>
          </div>
          <div className="space-y-2">
            {data.entry_pages.map((ep) => (
              <div key={ep.page} className="flex justify-between items-center text-xs text-slate-300 py-1 border-b border-white/5">
                <span className="font-mono text-white">{ep.page}</span>
                <span className="font-mono text-cyanAccent font-bold">{ep.entries.toLocaleString()} ({ep.pct}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Exit Pages */}
        <div className="p-5 rounded-2xl glass-panel space-y-3">
          <div className="flex items-center gap-2 text-coralAccent">
            <LogOut className="w-4 h-4" />
            <span className="font-semibold text-sm text-white">Primary Exit Pages</span>
          </div>
          <div className="space-y-2">
            {data.exit_pages.map((ep) => (
              <div key={ep.page} className="flex justify-between items-center text-xs text-slate-300 py-1 border-b border-white/5">
                <span className="font-mono text-white">{ep.page}</span>
                <span className="font-mono text-coralAccent font-bold">{ep.exits.toLocaleString()} ({ep.pct}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Individual Anonymized Session Path Explorer */}
      <div className="p-5 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-neon" />
            <span className="font-semibold text-sm text-white">Individual Session Path Explorer</span>
          </div>
          <span className="text-xs text-slate-400">Click any session to view exact timestamped journey</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
                <th className="py-2.5 px-3">Session ID</th>
                <th className="py-2.5 px-3">Device & Country</th>
                <th className="py-2.5 px-3">Traffic Source</th>
                <th className="py-2.5 px-3">Pages Visited</th>
                <th className="py-2.5 px-3">Duration</th>
                <th className="py-2.5 px-3">Outcome</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {data.sample_sessions.slice(0, 8).map((sess) => (
                <tr key={sess.session_id} className="hover:bg-white/5 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-medium text-cyanAccent">{sess.session_id}</td>
                  <td className="py-2.5 px-3 text-slate-300">{sess.device} • {sess.country}</td>
                  <td className="py-2.5 px-3 text-slate-300">{sess.traffic_source}</td>
                  <td className="py-2.5 px-3 font-mono text-white font-semibold">{sess.pages_visited} pages</td>
                  <td className="py-2.5 px-3 font-mono text-slate-300">{sess.duration_seconds}s</td>
                  <td className="py-2.5 px-3">
                    {sess.converted ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emeraldAccent bg-emeraldAccent/15 px-2 py-0.5 rounded">
                        <CheckCircle className="w-3 h-3" /> Converted
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 bg-white/5 px-2 py-0.5 rounded">
                        <XCircle className="w-3 h-3" /> Abandoned
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => setSelectedSession(sess)}
                      className="px-2.5 py-1 rounded-lg bg-electric/20 text-cyanAccent hover:bg-electric/30 font-medium transition-colors"
                    >
                      Inspect Path
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Selected Session Modal / Drawer */}
        {selectedSession && (
          <div className="mt-4 p-4 rounded-xl bg-navy-800/90 border border-cyanAccent/40 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-semibold text-white text-xs">
                Journey Trace for {selectedSession.session_id} ({selectedSession.user_id})
              </span>
              <button
                onClick={() => setSelectedSession(null)}
                className="text-slate-400 hover:text-white text-xs px-2 py-0.5"
              >
                Close
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {selectedSession.path.map((page: string, idx: number) => (
                <React.Fragment key={idx}>
                  <div className="px-3 py-1.5 rounded-lg bg-navy-950 border border-white/10 text-xs">
                    <span className="text-cyanAccent font-bold">Step {idx + 1}:</span>{' '}
                    <span className="text-white font-mono">{page}</span>
                    <span className="text-[10px] text-slate-400 block">
                      Dwell: {selectedSession.time_per_page[idx]}s
                    </span>
                  </div>
                  {idx < selectedSession.path.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
