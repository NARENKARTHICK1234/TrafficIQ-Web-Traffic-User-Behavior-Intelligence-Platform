import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import {
  FileDown,
  Printer,
  FileSpreadsheet,
  Download,
  Calendar,
  Layers,
  CheckCircle2,
  Share2,
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { filters } = useAnalytics();
  const [reportType, setReportType] = useState('executive');
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.generateReport(reportType, 'json')
      .then((res) => {
        setReportData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [reportType]);

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    api.generateReport(reportType, 'csv');
  };

  return (
    <div className="space-y-6">
      {/* Header (Matching Blueprint 14: Reports & Export) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
            Reports & Export
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Generate printable briefing dossiers, CSV datasets, and executive summaries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-neon/80 hover:bg-neon transition-colors shadow-glow-purple"
          >
            <Printer className="w-3.5 h-3.5" /> Export PDF
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-glow-green"
          >
            <Download className="w-3.5 h-3.5" /> Export Excel
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-electric hover:bg-blue-600 transition-all shadow-glow-blue"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>
      </div>

      {/* Report Type Selector Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl glass-panel">
        {[
          { id: 'executive', name: 'Executive Summary' },
          { id: 'traffic', name: 'Traffic Acquisition' },
          { id: 'devices', name: 'Hardware & OS' },
          { id: 'pages', name: 'Page Performance' },
          { id: 'all', name: 'Full Dossier (All Sections)' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setReportType(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              reportType === tab.id
                ? 'bg-electric text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Report Document Preview Sheet */}
      <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-white/10 space-y-8 max-w-4xl mx-auto shadow-2xl bg-navy-900/90 print:bg-white print:text-black print:p-0">
        {/* Document Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 print:border-black/20">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-cyanAccent block print:text-blue-600">
              TrafficIQ Intelligence Briefing
            </span>
            <h2 className="font-display font-bold text-2xl text-white mt-1 print:text-black">
              {reportData?.title || 'Telemetry Intelligence Report'}
            </h2>
            <span className="text-xs text-slate-400 block mt-0.5 font-mono print:text-gray-600">
              Report ID: {reportData?.report_id} • Generated: {reportData?.generated_at}
            </span>
          </div>

          <div className="text-right">
            <span className="px-3 py-1 rounded-full bg-emeraldAccent/15 border border-emeraldAccent/30 text-emeraldAccent text-xs font-bold font-mono">
              CONFIDENTIAL
            </span>
            <span className="text-xs text-slate-400 block mt-1 font-mono">
              {reportData?.total_records?.toLocaleString()} Records Analyzed
            </span>
          </div>
        </div>

        {/* Report Sections */}
        {loading ? (
          <div className="py-16 text-center text-slate-400 text-xs animate-pulse">
            Compiling intelligence dossier...
          </div>
        ) : (
          <div className="space-y-8">
            {reportData?.sections?.map((sec: any, idx: number) => (
              <div key={idx} className="space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2 print:text-black">
                  <span className="w-2 h-2 rounded-full bg-cyanAccent print:bg-blue-600" />
                  {sec.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed print:text-gray-700">
                  {sec.summary}
                </p>

                {/* Section KPIs */}
                {sec.kpis && (
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
                    {sec.kpis.map((k: any) => (
                      <div key={k.label} className="p-3 rounded-xl bg-navy-800/80 border border-white/5 print:bg-gray-100 print:border-gray-300 space-y-1">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block print:text-gray-600">
                          {k.label}
                        </span>
                        <span className="font-display font-bold text-base text-white print:text-black">
                          {k.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Section Table */}
                {sec.table && (
                  <div className="overflow-x-auto pt-2">
                    <table className="w-full text-left text-xs border border-white/10 rounded-xl overflow-hidden print:border-gray-300">
                      <thead className="bg-navy-950/80 border-b border-white/10 text-slate-400 uppercase text-[10px] print:bg-gray-200 print:text-gray-800">
                        <tr>
                          {Object.keys(sec.table[0] || {}).map((header) => (
                            <th key={header} className="py-2.5 px-3">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 print:divide-gray-300">
                        {sec.table.map((row: any, rIdx: number) => (
                          <tr key={rIdx} className="hover:bg-white/5">
                            {Object.values(row).map((val: any, vIdx: number) => (
                              <td key={vIdx} className="py-2.5 px-3 text-slate-300 font-mono print:text-gray-800">
                                {String(val)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
