import React from 'react';

const toneStyles = {
  default: 'bg-slate-800 text-slate-300 border-slate-700',
  info: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  warning: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  success: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  danger: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
};

const statusMap = {
  New: 'info',
  'In Progress': 'warning',
  Closed: 'success',
  Active: 'success',
  Admin: 'info',
  User: 'default',
};

export default function Badge({ label, variant, className = '' }) {
  const resolvedVariant = variant || statusMap[label] || 'default';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        toneStyles[resolvedVariant] || toneStyles.default
      } ${className}`}
    >
      {label}
    </span>
  );
}