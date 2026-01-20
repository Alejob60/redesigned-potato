'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface LatencyDataPoint {
  time: string;
  latency: number;
  tunnel: string;
}

interface LatencyChartProps {
  tunnelId: string;
  tunnelName: string;
}

const LatencyChart: React.FC<LatencyChartProps> = ({ tunnelId, tunnelName }) => {
  const [latencyData, setLatencyData] = useState<LatencyDataPoint[]>([]);

  useEffect(() => {
    // Simular datos de latencia en tiempo real
    const generateData = () => {
      const now = new Date();
      const newData = [];
      
      for (let i = 29; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 2000);
        newData.push({
          time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          latency: Math.floor(Math.random() * 50) + 15, // 15-65ms
          tunnel: tunnelName
        });
      }
      
      setLatencyData(newData);
    };

    generateData();
    const interval = setInterval(generateData, 2000);
    
    return () => clearInterval(interval);
  }, [tunnelName]);

  return (
    <div className="bg-slate-900/50 backdrop-blur-md rounded-xl border border-cyan-500/30 p-4">
      <h3 className="text-cyan-400 font-semibold mb-4 text-center">gráfica de latencia - {tunnelName}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={latencyData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="time" 
            stroke="#9CA3AF"
            fontSize={12}
            tick={{ fill: '#9CA3AF' }}
          />
          <YAxis 
            stroke="#9CA3AF"
            fontSize={12}
            tick={{ fill: '#9CA3AF' }}
            domain={[0, 100]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#111827',
              border: '1px solid #06B6D4',
              borderRadius: '8px',
              color: '#F9FAFB'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="latency" 
            stroke="#06B6D4" 
            strokeWidth={2}
            dot={{ stroke: '#06B6D4', strokeWidth: 2, r: 3 }}
            activeDot={{ r: 6, stroke: '#06B6D4', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="mt-2 text-center text-xs text-slate-400">
        latencia promedio: {(latencyData.reduce((sum, point) => sum + point.latency, 0) / latencyData.length).toFixed(1)}ms
      </div>
    </div>
  );
};

export default LatencyChart;