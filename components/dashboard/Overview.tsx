"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from "recharts";

const data = [
  { name: "01 Oct", total: 4500 },
  { name: "05 Oct", total: 5200 },
  { name: "10 Oct", total: 4800 },
  { name: "15 Oct", total: 6100 },
  { name: "20 Oct", total: 5500 },
  { name: "25 Oct", total: 6700 },
  { name: "31 Oct", total: 5900 },
];

export function Overview() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${value}`}
        />
        <Tooltip 
          cursor={{fill: 'rgba(255, 255, 255, 0.05)'}}
          contentStyle={{ backgroundColor: '#0a0c10', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
          itemStyle={{ color: '#3b82f6' }}
        />
        <Bar
          dataKey="total"
          radius={[4, 4, 0, 0]}
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={index % 2 === 0 ? "#1e40af" : "#3b82f6"} 
              fillOpacity={0.8}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
