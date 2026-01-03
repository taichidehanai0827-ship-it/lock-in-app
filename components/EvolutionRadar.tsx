
import React, { useMemo } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Task } from '../types';

interface EvolutionRadarProps {
  tasks: Task[];
}

const EvolutionRadar: React.FC<EvolutionRadarProps> = ({ tasks }) => {
  const labelMap: Record<string, string> = {
    'BODY': '肉体 / BODY',
    'INTELLECT': '知性 / INTELLECT',
    'SPIRIT': '精神 / SPIRIT'
  };

  const data = useMemo(() => {
    const categories = ['BODY', 'INTELLECT', 'SPIRIT'];
    return categories.map(cat => {
      const catTasks = tasks.filter(t => t.category === cat);
      const completed = catTasks.filter(t => t.completed).length;
      const total = catTasks.length;
      const score = total > 0 ? (completed / total) * 100 : 0;
      return { subject: labelMap[cat], value: Math.max(score, 10), rawCategory: cat };
    });
  }, [tasks]);

  return (
    <div className="border border-white/20 p-6 bg-black flex flex-col items-center">
      <div className="w-full text-xs text-zinc-500 mb-4 tracking-widest uppercase text-left">進化指標 / EVOLUTION INDEX</div>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="#333" />
            <PolarAngleAxis 
              dataKey="subject" 
              tick={{ fill: '#888', fontSize: 9, fontWeight: 'bold' }} 
            />
            <Radar
              name="Progress"
              dataKey="value"
              stroke="#FFF"
              fill="#FFF"
              fillOpacity={0.1}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 w-full">
        {data.map(d => (
          <div key={d.rawCategory} className="text-center">
            <div className="text-[9px] text-zinc-500 uppercase">{d.rawCategory}</div>
            <div className="text-lg font-bold">
              {Math.round(d.value)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvolutionRadar;
