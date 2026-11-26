import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

interface RadarDataPoint {
  subject: string;
  score: number;
  fullMark: number;
}

interface Props {
  data: RadarDataPoint[];
}

export const RadarChartWidget: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="rgba(255, 255, 255, 0.1)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: '#94A3B8', fontSize: 11, fontWeight: 500 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: '#64748B', fontSize: 10 }}
            stroke="rgba(255, 255, 255, 0.05)"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#131E35',
              borderColor: 'rgba(139, 92, 246, 0.3)',
              borderRadius: '12px',
              fontSize: '12px',
              color: '#FFF',
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
            }}
          />
          <Radar
            name="Engagement Index"
            dataKey="score"
            stroke="#8B5CF6"
            strokeWidth={2}
            fill="#8B5CF6"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
