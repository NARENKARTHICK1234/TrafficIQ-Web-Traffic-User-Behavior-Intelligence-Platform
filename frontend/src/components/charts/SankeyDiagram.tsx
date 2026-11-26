import React, { useState } from 'react';
import { SankeyNode, SankeyLink } from '../../types/analytics';

interface Props {
  nodes: SankeyNode[];
  links: SankeyLink[];
  totalSessions: number;
}

export const SankeyDiagram: React.FC<Props> = ({ nodes, links, totalSessions }) => {
  const [hoveredLink, setHoveredLink] = useState<SankeyLink | null>(null);

  if (!nodes || nodes.length === 0 || !links || links.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center text-slate-400 text-sm">
        Insufficient transition data to render Sankey flow.
      </div>
    );
  }

  // Group nodes by step column: "S1: /" -> col 0, "S2: /products" -> col 1, etc.
  const columns: { [col: number]: { name: string; id: number; totalValue: number }[] } = {
    0: [],
    1: [],
    2: [],
    3: [],
    4: []
  };

  nodes.forEach((node, idx) => {
    let col = 0;
    if (node.name.startsWith('S1:')) col = 0;
    else if (node.name.startsWith('S2:')) col = 1;
    else if (node.name.startsWith('S3:')) col = 2;
    else if (node.name.startsWith('S4:')) col = 3;
    else col = 4; // Exit or later

    // Calculate in/out flow volume for node
    const inVal = links.filter(l => l.target === idx).reduce((s, l) => s + l.value, 0);
    const outVal = links.filter(l => l.source === idx).reduce((s, l) => s + l.value, 0);
    const totalVal = Math.max(inVal, outVal, 1);

    columns[col].push({ name: node.name, id: idx, totalValue: totalVal });
  });

  // Layout parameters
  const svgWidth = 920;
  const svgHeight = 440;
  const colWidth = 130;
  const colSpacing = (svgWidth - colWidth * 5) / 4;

  // Node position map: nodeId -> { x, y, width, height }
  const nodePositions: { [nodeId: number]: { x: number; y: number; width: number; height: number; name: string } } = {};

  Object.entries(columns).forEach(([colStr, colNodes]) => {
    const colIdx = parseInt(colStr);
    const x = colIdx * (colWidth + colSpacing);
    const totalInCol = colNodes.reduce((sum, n) => sum + n.totalValue, 0) || 1;
    const availableHeight = svgHeight - 60;
    
    let currentY = 30;
    colNodes.forEach(node => {
      // Height proportional to share, clamped between 26 and 90
      const nodeH = Math.max(26, Math.min(80, (node.totalValue / totalInCol) * availableHeight * 0.7));
      nodePositions[node.id] = {
        x,
        y: currentY,
        width: colWidth,
        height: nodeH,
        name: node.name.replace(/^S\d+:\s*/, '')
      };
      currentY += nodeH + 16;
    });
  });

  const stageLabels = ['Step 1: Entry', 'Step 2: Exploration', 'Step 3: Intent', 'Step 4: Action', 'Outcome / Exit'];

  return (
    <div className="relative w-full overflow-x-auto">
      {/* Stage Headers */}
      <div className="flex justify-between mb-3 min-w-[920px] px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
        {stageLabels.map((label, idx) => (
          <div key={idx} className="w-[130px] text-center">
            {label}
          </div>
        ))}
      </div>

      <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full min-w-[920px] h-[440px] overflow-visible">
        <defs>
          <linearGradient id="link-grad-blue-purple" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="link-grad-purple-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="link-grad-exit" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F43F5E" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Links (Bezier Flow Ribbons) */}
        {links.map((link, idx) => {
          const src = nodePositions[link.source];
          const dst = nodePositions[link.target];
          if (!src || !dst) return null;

          const isExit = dst.name.toLowerCase().includes('exit');
          const isHovered = hoveredLink === link;
          
          const x0 = src.x + src.width;
          const y0 = src.y + src.height / 2;
          const x1 = dst.x;
          const y1 = dst.y + dst.height / 2;

          const strokeWidth = Math.max(3, Math.min(22, (link.value / (totalSessions || 1)) * 120));
          const curvature = 0.5;
          const xi = d3_interpolate(x0, x1);
          const x2 = xi(curvature);
          const x3 = xi(1 - curvature);

          const pathD = `M ${x0} ${y0} C ${x2} ${y0}, ${x3} ${y1}, ${x1} ${y1}`;

          return (
            <path
              key={idx}
              d={pathD}
              fill="none"
              stroke={
                isHovered
                  ? '#22D3EE'
                  : isExit
                  ? 'url(#link-grad-exit)'
                  : idx % 2 === 0
                  ? 'url(#link-grad-blue-purple)'
                  : 'url(#link-grad-purple-cyan)'
              }
              strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
              strokeOpacity={isHovered ? 0.9 : 0.6}
              className="cursor-pointer transition-all duration-200"
              onMouseEnter={() => setHoveredLink(link)}
              onMouseLeave={() => setHoveredLink(null)}
            />
          );
        })}

        {/* Nodes */}
        {Object.entries(nodePositions).map(([idStr, pos]) => {
          const isExit = pos.name.toLowerCase().includes('exit');
          return (
            <g key={idStr} className="cursor-pointer group">
              <rect
                x={pos.x}
                y={pos.y}
                width={pos.width}
                height={pos.height}
                rx={10}
                className={`transition-all duration-200 ${
                  isExit
                    ? 'fill-coralAccent/20 stroke-coralAccent/50'
                    : 'fill-navy-800/90 stroke-cyanAccent/40 group-hover:stroke-cyanAccent group-hover:fill-electric/30'
                }`}
                strokeWidth={1.5}
              />
              <text
                x={pos.x + pos.width / 2}
                y={pos.y + pos.height / 2 + 4}
                textAnchor="middle"
                className={`text-[11px] font-semibold select-none ${
                  isExit ? 'fill-coralAccent' : 'fill-white'
                }`}
              >
                {pos.name.length > 15 ? pos.name.slice(0, 14) + '…' : pos.name}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Floating Hover Tooltip */}
      {hoveredLink && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl glass-panel border border-cyanAccent/40 shadow-glow-cyan text-xs text-white z-20 flex items-center gap-3 pointer-events-none">
          <span className="text-cyanAccent font-bold">{hoveredLink.source_name}</span>
          <span>→</span>
          <span className="text-neon font-bold">{hoveredLink.target_name}</span>
          <span className="px-2 py-0.5 rounded bg-white/10 font-mono text-emeraldAccent font-bold">
            {hoveredLink.value.toLocaleString()} sessions
          </span>
          <span className="text-slate-400">
            ({((hoveredLink.value / (totalSessions || 1)) * 100).toFixed(1)}% of total)
          </span>
        </div>
      )}
    </div>
  );
};

function d3_interpolate(a: number, b: number) {
  return function (t: number) {
    return a * (1 - t) + b * t;
  };
}
