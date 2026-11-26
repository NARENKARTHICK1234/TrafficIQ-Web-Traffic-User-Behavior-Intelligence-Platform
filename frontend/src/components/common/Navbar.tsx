import React, { useEffect, useRef, useState } from 'react';
import { useAnalytics } from '../../context/AnalyticsContext';
import { useTheme } from '../../context/ThemeContext';
import {
  Search,
  Calendar,
  Smartphone,
  RefreshCw,
  Sun,
  Moon,
  Bell,
  Database,
  Filter as FilterIcon,
  Check,
} from 'lucide-react';

interface NavbarProps {
  sidebarCollapsed: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ sidebarCollapsed }) => {
  const { filters, updateFilter, resetFilters, activeDataset, resetToSampleData, globalSearch, setGlobalSearch } = useAnalytics();
  const { theme, setTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut Ctrl+K / Cmd+K to focus search (matching Reference 2)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleResetSample = async () => {
    setIsResetting(true);
    await resetToSampleData();
    setTimeout(() => setIsResetting(false), 600);
  };

  return (
    <header
      className={`fixed top-0 right-0 z-20 h-16 border-b border-white/10 glass-panel flex items-center justify-between px-6 transition-all duration-300 ${
        sidebarCollapsed ? 'left-20' : 'left-64'
      }`}
    >
      {/* Global Search Bar (Matching Reference 2 - RevenuePulse AI) */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            ref={searchInputRef}
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search pages, users, events, sessions..."
            className="w-full pl-9 pr-14 py-1.5 rounded-xl bg-navy-800/80 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyanAccent/50 focus:ring-1 focus:ring-cyanAccent/50 transition-all"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-slate-400 bg-white/10 px-1.5 py-0.5 rounded border border-white/10 pointer-events-none">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Global Filter Controls */}
      <div className="flex items-center gap-3">
        {/* Device Selector */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-navy-800/60 border border-white/10 text-xs text-slate-300">
          <Smartphone className="w-3.5 h-3.5 text-cyanAccent" />
          <select
            value={filters.deviceType}
            onChange={(e) => updateFilter('deviceType', e.target.value)}
            aria-label="Filter by Device"
            className="bg-transparent border-none text-xs text-white focus:outline-none cursor-pointer pr-1"
          >
            <option value="all" className="bg-navy-900 text-white">All Devices</option>
            <option value="Desktop" className="bg-navy-900 text-white">Desktop</option>
            <option value="Mobile" className="bg-navy-900 text-white">Mobile</option>
            <option value="Tablet" className="bg-navy-900 text-white">Tablet</option>
          </select>
        </div>

        {/* Traffic Source Selector */}
        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-navy-800/60 border border-white/10 text-xs text-slate-300">
          <FilterIcon className="w-3.5 h-3.5 text-neon" />
          <select
            value={filters.trafficSource}
            onChange={(e) => updateFilter('trafficSource', e.target.value)}
            aria-label="Filter by Traffic Source"
            className="bg-transparent border-none text-xs text-white focus:outline-none cursor-pointer pr-1"
          >
            <option value="all" className="bg-navy-900 text-white">All Sources</option>
            <option value="Organic Search" className="bg-navy-900 text-white">Organic Search</option>
            <option value="Direct" className="bg-navy-900 text-white">Direct</option>
            <option value="Social Media" className="bg-navy-900 text-white">Social Media</option>
            <option value="Paid Search" className="bg-navy-900 text-white">Paid Search</option>
            <option value="Referral" className="bg-navy-900 text-white">Referral</option>
          </select>
        </div>

        {/* Active Dataset Pill */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyanAccent/10 border border-cyanAccent/30 text-xs text-cyanAccent">
          <Database className="w-3.5 h-3.5" />
          <span className="truncate max-w-[140px] font-medium">{activeDataset}</span>
          <button
            onClick={handleResetSample}
            disabled={isResetting}
            title="Reset to Sample Dataset (10,000 records)"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <RefreshCw className={`w-3 h-3 ${isResetting ? 'animate-spin text-cyanAccent' : ''}`} />
          </button>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 border border-white/10 transition-colors"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amberAccent" /> : <Moon className="w-4 h-4 text-neon" />}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 border border-white/10 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-neon animate-pulse" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl glass-panel p-4 shadow-2xl border border-white/15 z-50">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                <span className="text-xs font-semibold text-white">System Notifications</span>
                <span className="text-[10px] text-cyanAccent">3 New</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2 rounded-lg bg-navy-800/80 border border-white/5">
                  <p className="text-white font-medium">Dataset Loaded Successfully</p>
                  <p className="text-slate-400 text-[11px]">12,000 records active with 100% schema validation score.</p>
                </div>
                <div className="p-2 rounded-lg bg-navy-800/80 border border-white/5">
                  <p className="text-neon font-medium">Anomaly Detected</p>
                  <p className="text-slate-400 text-[11px]">Mobile checkout drop-off surged 8.2% on Saturday.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Pill */}
        <div className="flex items-center gap-2 pl-2 border-l border-white/10">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-neon to-cyanAccent p-0.5 shadow-glow-purple">
            <div className="w-full h-full bg-navy-900 rounded-[10px] flex items-center justify-center font-bold text-xs text-white">
              TI
            </div>
          </div>
          <div className="hidden 2xl:flex flex-col">
            <span className="text-xs font-semibold text-white leading-tight">Data Lead</span>
            <span className="text-[10px] text-slate-400">Enterprise</span>
          </div>
        </div>
      </div>
    </header>
  );
};
