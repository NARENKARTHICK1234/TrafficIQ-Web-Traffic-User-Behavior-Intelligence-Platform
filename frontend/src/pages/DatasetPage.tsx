import React, { useEffect, useState, useRef } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import { QualityReport } from '../types/analytics';
import { GaugeMeter } from '../components/charts/GaugeMeter';
import {
  Upload,
  Database,
  Download,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  FileText,
  Table,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const DatasetPage: React.FC = () => {
  const { activeDataset, refreshTrigger, triggerRefresh, resetToSampleData } = useAnalytics();
  const [quality, setQuality] = useState<QualityReport | null>(null);
  const [preview, setPreview] = useState<any>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    api.getQuality().then((q) => setQuality(q)).catch(() => {});
    api.getPreview(20).then((p) => setPreview(p)).catch(() => {});
  }, [refreshTrigger, activeDataset]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadSuccess(null);
    setUploadError(null);

    try {
      const res = await api.uploadDataset(file);
      setUploadSuccess(`Dataset "${res.filename}" successfully uploaded and activated!`);
      triggerRefresh();
    } catch (err: any) {
      setUploadError(err.message || 'Failed to upload dataset.');
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = () => {
    window.open('/api/datasets/download', '_blank');
  };

  const completenessData = quality ? [
    { name: 'Populated Cells', value: quality.completeness_pct },
    { name: 'Missing', value: Math.max(0, 100 - quality.completeness_pct) },
  ] : [];

  return (
    <div className="space-y-6">
      {/* Header (Matching Blueprint 13: Dataset Management) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
            Dataset Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Ingest custom CSV/JSON/Excel datasets, evaluate schema integrity, and verify telemetry hygiene.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={resetToSampleData}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white glass-panel hover:bg-white/10 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyanAccent" /> Reset Sample Dataset
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-electric/20 border border-cyanAccent/30 hover:bg-electric/30 transition-all shadow-glow-cyan"
          >
            <Download className="w-3.5 h-3.5 text-cyanAccent" /> Download Active CSV
          </button>
        </div>
      </div>

      {/* Row 1: Drag-and-drop Ingestion Card */}
      <div className="p-8 rounded-3xl glass-panel-glow text-center border-dashed border-2 border-cyanAccent/40 space-y-4 relative overflow-hidden">
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.xlsx,.xls,.json"
          onChange={handleFileUpload}
          className="hidden"
        />

        <div className="w-14 h-14 rounded-2xl bg-cyanAccent/15 border border-cyanAccent/30 flex items-center justify-center mx-auto text-cyanAccent shadow-glow-cyan">
          <Upload className={`w-7 h-7 ${uploading ? 'animate-bounce' : ''}`} />
        </div>

        <div>
          <h3 className="font-display font-bold text-lg text-white">
            {uploading ? 'Processing Dataset...' : 'Upload Traffic Dataset'}
          </h3>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            Drop your CSV, Excel (.xlsx, .xls) or JSON event telemetry files here. Schema integrity and session journeys will be recalculated instantly.
          </p>
        </div>

        <div className="flex justify-center gap-3 pt-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-electric via-neon to-cyanAccent shadow-glow-purple hover:scale-105 transition-all"
          >
            Select Local File
          </button>
        </div>

        {uploadSuccess && (
          <div className="mt-3 p-3 rounded-xl bg-emeraldAccent/15 border border-emeraldAccent/30 text-emeraldAccent text-xs font-semibold inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {uploadSuccess}
          </div>
        )}

        {uploadError && (
          <div className="mt-3 p-3 rounded-xl bg-coralAccent/15 border border-coralAccent/30 text-coralAccent text-xs font-semibold inline-flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> {uploadError}
          </div>
        )}
      </div>

      {/* Row 2: Data Quality Score & Schema Health */}
      {quality && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quality Score Gauge */}
          <div className="p-5 rounded-2xl glass-panel flex flex-col justify-between items-center text-center">
            <div className="w-full flex items-center justify-between">
              <span className="font-semibold text-sm text-white">Dataset Quality Score</span>
              <span className="text-xs font-mono text-cyanAccent">{quality.active_dataset}</span>
            </div>
            <GaugeMeter value={quality.score} title="Integrity Index" subtitle="Overall Hygiene" />
            <p className="text-xs text-slate-400">
              Evaluated across {quality.total_records.toLocaleString()} records, {quality.columns_count} columns, and {quality.total_sessions.toLocaleString()} sessions.
            </p>
          </div>

          {/* Completeness Donut */}
          <div className="p-5 rounded-2xl glass-panel space-y-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-white">Data Completeness</span>
              <span className="text-xs text-emeraldAccent font-semibold">{quality.completeness_pct}%</span>
            </div>
            <div className="h-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={completenessData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={4}
                  >
                    <Cell fill="#10B981" />
                    <Cell fill="rgba(255, 255, 255, 0.1)" />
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
                <span className="font-display font-bold text-xl text-white">{quality.completeness_pct}%</span>
                <span className="text-[10px] text-slate-400">Populated</span>
              </div>
            </div>
            <div className="text-xs text-slate-300 text-center">
              Zero unhandled nulls across critical user journey nodes.
            </div>
          </div>

          {/* Schema Integrity Verification Log */}
          <div className="p-5 rounded-2xl glass-panel space-y-3">
            <span className="font-semibold text-sm text-white block">Schema Validation Issues Log</span>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {quality.issues.map((iss, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-navy-800/80 border border-white/5 flex items-start gap-2 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emeraldAccent shrink-0 mt-0.5" />
                  <span className="text-slate-300 leading-tight">{iss}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Row 3: Raw Dataset Preview Table */}
      {preview && (
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Table className="w-4 h-4 text-cyanAccent" />
              <span className="font-semibold text-sm text-white">Dataset Schema Preview</span>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Displaying first {preview.rows.length} of {preview.total_records.toLocaleString()} rows
            </span>
          </div>

          <div className="overflow-x-auto max-h-80 border border-white/10 rounded-xl">
            <table className="w-full text-left text-xs whitespace-nowrap">
              <thead className="bg-navy-950/80 sticky top-0 border-b border-white/10">
                <tr className="text-slate-400 uppercase text-[10px]">
                  {preview.columns.map((col: string) => (
                    <th key={col} className="py-2.5 px-3 font-mono">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {preview.rows.map((row: any, rIdx: number) => (
                  <tr key={rIdx} className="hover:bg-white/5 transition-colors font-mono text-[11px]">
                    {preview.columns.map((col: string) => (
                      <td key={col} className="py-2 px-3 text-slate-300">
                        {String(row[col])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
