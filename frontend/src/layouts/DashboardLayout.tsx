import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/common/Sidebar';
import { Navbar } from '../components/common/Navbar';
import { PageBackground, BackgroundVariant } from '../components/backgrounds/PageBackgrounds';
import { useAnalytics } from '../context/AnalyticsContext';
import { Calendar, Filter, X } from 'lucide-react';

export const DashboardLayout: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();
  const { filters, updateFilter, resetFilters } = useAnalytics();

  // Determine background variant based on current route
  const getVariant = (): BackgroundVariant => {
    const path = location.pathname.replace('/', '');
    if (!path || path === 'dashboard') return 'overview';
    if (['traffic', 'behavior', 'journeys', 'funnel', 'sources', 'devices', 'geography', 'heatmap', 'pages', 'insights', 'dataset', 'reports', 'settings'].includes(path)) {
      return path as BackgroundVariant;
    }
    return 'overview';
  };

  const hasActiveFilters = Boolean(
    filters.startDate || filters.endDate || (filters.deviceType && filters.deviceType !== 'all') || (filters.trafficSource && filters.trafficSource !== 'all') || (filters.country && filters.country !== 'all')
  );

  return (
    <div className="min-h-screen relative flex">
      <PageBackground variant={getVariant()} />
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
      <Navbar sidebarCollapsed={sidebarCollapsed} />

      {/* Main Content Area */}
      <main
        className={`flex-1 transition-all duration-300 pt-20 px-6 pb-12 overflow-x-hidden ${
          sidebarCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        {/* Quick Filter Bar (Ref 6 - SiteBehaviour style) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl glass-panel">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-cyanAccent" />
            <span className="text-xs font-medium text-slate-300">Time Range:</span>
            <div className="flex items-center gap-1 bg-navy-800/80 p-0.5 rounded-lg border border-white/10 text-xs">
              <button
                onClick={() => {
                  updateFilter('startDate', '2026-10-31');
                  updateFilter('endDate', '2026-10-31');
                }}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filters.startDate === '2026-10-31' && filters.endDate === '2026-10-31'
                    ? 'bg-electric text-white font-medium'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Today
              </button>
              <button
                onClick={() => {
                  updateFilter('startDate', '2026-10-24');
                  updateFilter('endDate', '2026-10-31');
                }}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filters.startDate === '2026-10-24'
                    ? 'bg-electric text-white font-medium'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Last 7 Days
              </button>
              <button
                onClick={() => {
                  updateFilter('startDate', '2026-10-01');
                  updateFilter('endDate', '2026-10-31');
                }}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filters.startDate === '2026-10-01' || (!filters.startDate && !filters.endDate)
                    ? 'bg-electric text-white font-medium'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Last 30 Days
              </button>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-amberAccent flex items-center gap-1 font-medium">
                <Filter className="w-3.5 h-3.5" /> Filters Applied
              </span>
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white px-2 py-1 rounded-lg bg-white/5 border border-white/10 transition-colors"
              >
                <X className="w-3 h-3" /> Reset All
              </button>
            </div>
          )}
        </div>

        <Outlet />
      </main>
    </div>
  );
};
