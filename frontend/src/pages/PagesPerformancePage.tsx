import React, { useEffect, useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { api } from '../services/api';
import {
  FileSpreadsheet,
  Search,
  ArrowUpDown,
  Download,
  Clock,
  Eye,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export const PagesPerformancePage: React.FC = () => {
  const { filters, refreshTrigger } = useAnalytics();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('pageviews');
  const [sortAsc, setSortAsc] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  useEffect(() => {
    setLoading(true);
    api.getPages(filters)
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

  // Filter and sort table rows
  let filteredPages = data.pages.filter((p: any) =>
    p.page_url.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.page_title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  filteredPages.sort((a: any, b: any) => {
    const valA = a[sortField];
    const valB = b[sortField];
    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(filteredPages.length / pageSize) || 1;
  const paginatedPages = filteredPages.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const handleExportCSV = () => {
    const headers = ['Page URL', 'Title', 'Pageviews', 'Unique Visitors', 'Avg Time (s)', 'Entry Count', 'Exit Count', 'Exit Rate (%)', 'Conversion (%)'];
    const rows = filteredPages.map((p: any) => [
      p.page_url,
      `"${p.page_title}"`,
      p.pageviews,
      p.unique_visitors,
      p.avg_time_on_page,
      p.entry_count,
      p.exit_count,
      p.exit_rate,
      p.conversion_contribution
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e: any[]) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'trafficiq_page_performance.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header (Matching Blueprint 11: Page Performance) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
            Page Performance
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Analyze time on page, exit rates, conversion contribution, and pageview velocity.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-electric/20 border border-cyanAccent/30 hover:bg-electric/30 transition-all shadow-glow-cyan"
        >
          <Download className="w-3.5 h-3.5 text-cyanAccent" /> Export CSV Table
        </button>
      </div>

      {/* Row 1: Top Viewed Pages Scorecards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.top_viewed.slice(0, 4).map((page: any, idx: number) => (
          <div key={page.page_url} className="p-4 rounded-2xl glass-panel space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-cyanAccent font-semibold truncate max-w-[130px]">{page.page_url}</span>
              <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-slate-300">#{idx + 1}</span>
            </div>
            <div className="text-xl font-bold font-display text-white">
              {page.pageviews.toLocaleString()} <span className="text-xs font-sans text-slate-400 font-normal">views</span>
            </div>
            <div className="flex justify-between text-xs text-slate-400 pt-1 border-t border-white/5">
              <span>Avg Dwell: {page.avg_time_on_page}s</span>
              <span className="text-emeraldAccent font-semibold">{page.conversion_contribution}% Conv</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Interactive Table */}
      <div className="p-5 rounded-2xl glass-panel space-y-4">
        {/* Search & Counter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search page URL or title..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-navy-800/80 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyanAccent/50"
            />
          </div>

          <span className="text-xs text-slate-400">
            Showing {filteredPages.length} of {data.pages.length} pages
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
                <th onClick={() => handleSort('page_url')} className="py-2.5 px-3 cursor-pointer hover:text-white">
                  <div className="flex items-center gap-1">Page URL <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th onClick={() => handleSort('pageviews')} className="py-2.5 px-3 cursor-pointer hover:text-white">
                  <div className="flex items-center gap-1">Views <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th onClick={() => handleSort('unique_visitors')} className="py-2.5 px-3 cursor-pointer hover:text-white">
                  <div className="flex items-center gap-1">Visitors <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th onClick={() => handleSort('avg_time_on_page')} className="py-2.5 px-3 cursor-pointer hover:text-white">
                  <div className="flex items-center gap-1">Avg Dwell (s) <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th onClick={() => handleSort('entry_count')} className="py-2.5 px-3 cursor-pointer hover:text-white">
                  <div className="flex items-center gap-1">Entries <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th onClick={() => handleSort('exit_rate')} className="py-2.5 px-3 cursor-pointer hover:text-white">
                  <div className="flex items-center gap-1">Exit Rate <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th onClick={() => handleSort('conversion_contribution')} className="py-2.5 px-3 text-right cursor-pointer hover:text-white">
                  <div className="flex items-center justify-end gap-1">Conversion % <ArrowUpDown className="w-3 h-3" /></div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {paginatedPages.map((page: any) => (
                <tr key={page.page_url} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-mono font-semibold text-white block">{page.page_url}</span>
                    <span className="text-[11px] text-slate-400 block">{page.page_title}</span>
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-cyanAccent">{page.pageviews.toLocaleString()}</td>
                  <td className="py-3 px-3 font-mono text-slate-300">{page.unique_visitors.toLocaleString()}</td>
                  <td className="py-3 px-3 font-mono text-slate-200">{page.avg_time_on_page}s</td>
                  <td className="py-3 px-3 font-mono text-slate-300">{page.entry_count.toLocaleString()}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded font-mono font-semibold ${
                      page.exit_rate > 50 ? 'bg-coralAccent/15 text-coralAccent' : 'bg-white/5 text-slate-300'
                    }`}>
                      {page.exit_rate}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="px-2 py-0.5 rounded bg-emeraldAccent/15 text-emeraldAccent font-mono font-bold">
                      {page.conversion_contribution}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs text-slate-400">
          <span>Page {currentPage} of {totalPages}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
