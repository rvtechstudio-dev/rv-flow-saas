import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';

const BAR_COLORS = {
  New: '#6366f1',
  'In Progress': '#f59e0b',
  Closed: '#10b981',
};

export default function StatusChart({
  records = [],
  title = 'Records by Status',
  emptyText = 'No status data available yet.',
}) {
  const counts = ['New', 'In Progress', 'Closed'].map((status) => ({
    name: status,
    count: records.filter((r) => r.status === status).length,
  }));

  const hasData = counts.some((item) => item.count > 0);

  return (
    <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
      <h3 className="text-base font-semibold text-white mb-4">{title}</h3>
      <div className="h-64">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={counts}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
              <YAxis allowDecimals={false} stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  color: '#f8fafc',
                }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {counts.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={BAR_COLORS[entry.name] || '#6366f1'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-sm text-slate-400 text-center px-4">
            {emptyText}
          </div>
        )}
      </div>
    </div>
  );
}