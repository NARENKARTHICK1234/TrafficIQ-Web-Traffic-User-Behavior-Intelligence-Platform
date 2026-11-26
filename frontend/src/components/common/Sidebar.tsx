import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  TrendingUp,
  Activity,
  GitFork,
  Filter,
  Share2,
  Smartphone,
  Globe2,
  Flame,
  FileSpreadsheet,
  Sparkles,
  Database,
  FileDown,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
}

const navItems = [
  { name: 'Overview', path: '/dashboard', icon: Home, pageNum: '02' },
  { name: 'Traffic Analysis', path: '/traffic', icon: TrendingUp, pageNum: '03' },
  { name: 'User Behavior', path: '/behavior', icon: Activity, pageNum: '04' },
  { name: 'User Journey Mapping', path: '/journeys', icon: GitFork, pageNum: '05', badge: 'Flagship' },
  { name: 'Conversion Funnel', path: '/funnel', icon: Filter, pageNum: '06' },
  { name: 'Traffic Sources', path: '/sources', icon: Share2, pageNum: '07' },
  { name: 'Device & Browser', path: '/devices', icon: Smartphone, pageNum: '08' },
  { name: 'Geographic Analytics', path: '/geography', icon: Globe2, pageNum: '09' },
  { name: 'Heatmap Analysis', path: '/heatmap', icon: Flame, pageNum: '10' },
  { name: 'Page Performance', path: '/pages', icon: FileSpreadsheet, pageNum: '11' },
  { name: 'Smart Insights', path: '/insights', icon: Sparkles, pageNum: '12', badge: 'AI' },
  { name: 'Dataset Management', path: '/dataset', icon: Database, pageNum: '13' },
  { name: 'Reports & Export', path: '/reports', icon: FileDown, pageNum: '14' },
  { name: 'Settings', path: '/settings', icon: Settings, pageNum: '15' },
];

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-30 transition-all duration-300 flex flex-col border-r border-white/10 glass-panel bg-navy-950/90 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
        <NavLink to="/" className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-electric via-neon to-cyanAccent flex items-center justify-center shadow-glow-purple shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <span className="font-display font-bold text-lg tracking-wider text-white">
              Traffic<span className="text-cyanAccent">IQ</span>
            </span>
          )}
        </NavLink>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation List (Matching reference image active square icon style) */}
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-neon to-purple-600 text-white shadow-glow-purple font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                } ${collapsed ? 'justify-center px-0' : ''}`
              }
              title={item.name}
            >
              <div className="w-6 h-6 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              {!collapsed && (
                <div className="flex items-center justify-between flex-1 overflow-hidden">
                  <span className="truncate">{item.name}</span>
                  {item.badge && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-white/20 text-white uppercase">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Bottom Live Indicator */}
      {!collapsed && (
        <div className="p-3 mx-3 mb-4 rounded-xl bg-navy-800/80 border border-white/5 flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emeraldAccent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emeraldAccent"></span>
          </span>
          <span className="text-[11px] text-slate-300 font-medium">10,000 Records Active</span>
        </div>
      )}
    </aside>
  );
};
