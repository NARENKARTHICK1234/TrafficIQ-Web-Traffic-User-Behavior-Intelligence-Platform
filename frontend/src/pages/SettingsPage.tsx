import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAnalytics } from '../context/AnalyticsContext';
import {
  Settings,
  Sun,
  Moon,
  Laptop,
  Palette,
  Zap,
  Clock,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { theme, setTheme, accent, setAccent, reducedMotion, setReducedMotion } = useTheme();
  const { resetFilters, resetToSampleData } = useAnalytics();
  const [saveToast, setSaveToast] = useState(false);

  const handleResetPreferences = () => {
    setTheme('dark');
    setAccent('purple');
    setReducedMotion(false);
    resetFilters();
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header (Matching Blueprint 15: Settings) */}
      <div>
        <h1 className="font-display font-bold text-2xl lg:text-3xl text-white">
          Settings
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Customize UI theme modes, color accents, accessibility motion preferences, and telemetry options.
        </p>
      </div>

      {saveToast && (
        <div className="p-3 rounded-xl bg-emeraldAccent/15 border border-emeraldAccent/30 text-emeraldAccent text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> Preferences have been reset to factory defaults.
        </div>
      )}

      {/* Setting Section 1: Appearance & Theme */}
      <div className="p-6 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center gap-2 text-white font-semibold text-sm">
          <Sun className="w-4 h-4 text-amberAccent" />
          <span>Interface Appearance</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { id: 'dark', label: 'Dark Midnight (Default)', icon: Moon },
            { id: 'light', label: 'Light Studio', icon: Sun },
            { id: 'system', label: 'Match System OS', icon: Laptop },
          ].map((mode) => {
            const Icon = mode.icon;
            const isSelected = theme === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => setTheme(mode.id as any)}
                className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${
                  isSelected
                    ? 'bg-electric/20 border-cyanAccent/50 shadow-glow-cyan text-white'
                    : 'bg-navy-800/60 border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-5 h-5 ${isSelected ? 'text-cyanAccent' : 'text-slate-400'}`} />
                <span className="text-xs font-medium">{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Setting Section 2: Accent Lighting Preference */}
      <div className="p-6 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center gap-2 text-white font-semibold text-sm">
          <Palette className="w-4 h-4 text-neon" />
          <span>Telemetry Accent Palette</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { id: 'purple', label: 'Neon Purple', color: '#8B5CF6' },
            { id: 'blue', label: 'Electric Blue', color: '#2563EB' },
            { id: 'cyan', label: 'Vibrant Cyan', color: '#22D3EE' },
            { id: 'emerald', label: 'Emerald Green', color: '#10B981' },
          ].map((item) => {
            const isSelected = accent === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setAccent(item.id as any)}
                className={`p-3.5 rounded-xl border flex items-center gap-2.5 transition-all ${
                  isSelected
                    ? 'bg-white/10 border-white/30 text-white font-semibold shadow-glass'
                    : 'bg-navy-800/60 border-white/5 text-slate-400 hover:text-white'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Setting Section 3: Performance & Motion Accessibility */}
      <div className="p-6 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center gap-2 text-white font-semibold text-sm">
          <Zap className="w-4 h-4 text-cyanAccent" />
          <span>Hardware Acceleration & Reduced Motion</span>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-navy-800/60 border border-white/5">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-white block">Reduced Motion Mode</span>
            <span className="text-[11px] text-slate-400 block">
              Disables mesh gradient pulses and ambient particle animations for low-spec devices or accessibility.
            </span>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={(e) => setReducedMotion(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-navy-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyanAccent"></div>
          </label>
        </div>
      </div>

      {/* Setting Section 4: Data Reset & System State */}
      <div className="p-6 rounded-2xl glass-panel space-y-4">
        <div className="flex items-center gap-2 text-white font-semibold text-sm">
          <RotateCcw className="w-4 h-4 text-coralAccent" />
          <span>Factory Reset & Preferences</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-navy-800/60 border border-white/5">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-white block">Reset All Preferences</span>
            <span className="text-[11px] text-slate-400 block">
              Reverts theme, filters, and color accents back to production defaults.
            </span>
          </div>

          <button
            onClick={handleResetPreferences}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-coralAccent bg-coralAccent/15 border border-coralAccent/30 hover:bg-coralAccent/25 transition-colors"
          >
            Reset Preferences
          </button>
        </div>
      </div>
    </div>
  );
};
