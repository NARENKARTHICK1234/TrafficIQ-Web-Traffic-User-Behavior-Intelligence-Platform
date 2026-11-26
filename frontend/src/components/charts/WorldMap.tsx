import React, { useState } from 'react';
import { Globe, MapPin } from 'lucide-react';

interface Hotspot {
  country: string;
  lat: number;
  lng: number;
  sessions: number;
  visitors: number;
  conversion_rate: number;
}

interface CountryStat {
  country: string;
  sessions: number;
  visitors: number;
  pct: number;
  conversion_rate: number;
}

interface Props {
  hotspots: Hotspot[];
  countries: CountryStat[];
}

export const WorldMap: React.FC<Props> = ({ hotspots, countries }) => {
  const [hoveredCountry, setHoveredCountry] = useState<Hotspot | null>(null);

  // Simple equirectangular projection from lat/lng to SVG viewBox (1000 x 500)
  const project = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 1000;
    const y = ((90 - lat) / 180) * 500;
    return { x, y };
  };

  return (
    <div className="space-y-4">
      {/* Interactive Map Visual */}
      <div className="relative rounded-2xl bg-navy-950/80 border border-white/10 p-4 overflow-hidden">
        {/* Subtle World Map Outlines / Continents SVG */}
        <svg viewBox="0 0 1000 500" className="w-full h-[320px] lg:h-[380px] overflow-visible">
          <defs>
            <radialGradient id="hotspot-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8" />
              <stop offset="40%" stopColor="#8B5CF6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Graticule Lines */}
          <path
            d="M 0,125 L 1000,125 M 0,250 L 1000,250 M 0,375 L 1000,375 M 250,0 L 250,500 M 500,0 L 500,500 M 750,0 L 750,500"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Stylized continent outlines (Reference 8 style) */}
          {/* North America */}
          <path
            d="M 150,90 Q 220,70 300,110 Q 280,180 230,220 Q 200,200 170,160 Z"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          {/* South America */}
          <path
            d="M 280,240 Q 340,260 330,360 Q 280,440 260,380 Q 260,300 280,240 Z"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          {/* Europe */}
          <path
            d="M 480,90 Q 560,80 570,140 Q 520,180 470,140 Z"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          {/* Africa */}
          <path
            d="M 470,180 Q 560,190 560,300 Q 520,380 470,300 Z"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          {/* Asia */}
          <path
            d="M 580,80 Q 820,90 850,220 Q 750,280 640,220 Q 580,160 580,80 Z"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          {/* Australia */}
          <path
            d="M 780,320 Q 880,310 880,390 Q 810,410 780,350 Z"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />

          {/* Hotspot Radar Nodes */}
          {hotspots.map((spot) => {
            const { x, y } = project(spot.lat, spot.lng);
            const isHovered = hoveredCountry?.country === spot.country;
            const radius = Math.max(8, Math.min(24, Math.sqrt(spot.sessions) * 0.4));

            return (
              <g
                key={spot.country}
                className="cursor-pointer group"
                onMouseEnter={() => setHoveredCountry(spot)}
                onMouseLeave={() => setHoveredCountry(null)}
              >
                {/* Pulsing Aura Circle */}
                <circle cx={x} cy={y} r={radius * 1.8} fill="url(#hotspot-aura)" className="animate-pulse" />
                {/* Radar Ring */}
                <circle
                  cx={x}
                  cy={y}
                  r={radius}
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth={isHovered ? 2.5 : 1.5}
                  strokeOpacity={0.8}
                />
                {/* Core Dot */}
                <circle cx={x} cy={y} r={3.5} fill="#F8FAFC" />

                {/* Country Name Label */}
                <text
                  x={x}
                  y={y - radius - 4}
                  textAnchor="middle"
                  className="text-[10px] fill-slate-300 font-semibold select-none group-hover:fill-cyanAccent"
                >
                  {spot.country}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredCountry && (
          <div className="absolute top-4 right-4 p-3 rounded-xl glass-panel border border-cyanAccent/40 shadow-glow-cyan text-xs text-white z-20 space-y-1">
            <div className="flex items-center gap-2 font-bold text-cyanAccent">
              <MapPin className="w-3.5 h-3.5" />
              <span>{hoveredCountry.country}</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-slate-300">
              <span>Total Sessions:</span>
              <span className="font-mono font-bold text-white">{hoveredCountry.sessions.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-slate-300">
              <span>Unique Visitors:</span>
              <span className="font-mono text-slate-200">{hoveredCountry.visitors.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-slate-300">
              <span>Conversion Rate:</span>
              <span className="font-mono font-bold text-emeraldAccent">{hoveredCountry.conversion_rate}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Country Ranking Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {countries.slice(0, 5).map((c, idx) => (
          <div key={c.country} className="p-3 rounded-xl bg-navy-800/60 border border-white/5 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-white truncate max-w-[90px]">{c.country}</span>
              <span className="text-[10px] font-mono text-cyanAccent font-bold">#{idx + 1}</span>
            </div>
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-slate-400 text-[11px]">{c.sessions.toLocaleString()} sess</span>
              <span className="text-emeraldAccent font-semibold">{c.pct}%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-electric to-cyanAccent rounded-full"
                style={{ width: `${c.pct * 2.5}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
