import React, { useState, useEffect, useCallback } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { TrendingUp, Users, Layers, CheckCircle2, RefreshCw } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';

export default function Overview({ searchQuery = '', currentUser }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const isAdmin = currentUser?.role === 'Admin';

  const loadOverviewData = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const res = await axiosInstance.get('/records');
      setRecords(res.data.data || []);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Unable to load overview data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOverviewData();
  }, [loadOverviewData]);

  const filteredRecords = records.filter(
    (item) =>
      item.clientName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.workflowType?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPipelineValue = filteredRecords.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );
  const closedCount = filteredRecords.filter((item) => item.status === 'Closed').length;
  const completionRate =
    filteredRecords.length > 0
      ? ((closedCount / filteredRecords.length) * 100).toFixed(1)
      : '0.0';
  const uniqueModules = new Set(filteredRecords.map((item) => item.workflowType)).size;

  const kpiCards = [
    {
      title: isAdmin ? 'Total Workspace Value' : 'My Total Value',
      value: `₹${totalPipelineValue.toLocaleString('en-IN')}`,
      subText: `${filteredRecords.length} entries`,
      icon: TrendingUp,
    },
    {
      title: isAdmin ? 'Total Records' : 'My Records',
      value: String(filteredRecords.length),
      subText: 'Live from MongoDB',
      icon: Layers,
    },
    {
      title: 'Active Modules',
      value: String(uniqueModules),
      subText: 'CRM / Booking / Inventory',
      icon: Users,
    },
    {
      title: 'Closed / Completed Rate',
      value: `${completionRate}%`,
      subText: `${closedCount} closed records`,
      icon: CheckCircle2,
    },
  ];

  const moduleMap = {};
  for (const item of filteredRecords) {
    const key = item.workflowType || 'General';
    moduleMap[key] = (moduleMap[key] || 0) + Number(item.amount || 0);
  }

  const chartData = Object.entries(moduleMap).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {isAdmin ? 'Admin Dashboard Overview' : `${currentUser?.name || 'User'}'s Overview`}
          </h1>
          <p className="text-sm text-slate-400">
            {isAdmin
              ? 'Real-time summary across all workspace records.'
              : 'Real-time summary of your personal records.'}
          </p>
        </div>

        <button
          onClick={loadOverviewData}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-sm text-slate-200 transition-colors cursor-pointer self-start"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Stats</span>
        </button>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-300 text-sm">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex items-start justify-between"
            >
              <div>
                <p className="text-xs font-medium text-slate-400">{card.title}</p>
                <h2 className="text-2xl font-bold text-white mt-1">
                  {loading ? '...' : card.value}
                </h2>
                <span className="inline-block mt-2 text-xs font-medium text-emerald-400">
                  {card.subText}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-5 rounded-xl bg-slate-900 border border-slate-800">
          <h3 className="text-base font-semibold text-white mb-4">
            Value Breakdown by Module (₹)
          </h3>
          <div className="h-64">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      color: '#f8fafc',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fill="url(#colorVal)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-slate-400">
                {loading
                  ? 'Loading chart data...'
                  : 'Add a record to view module breakdown chart.'}
              </div>
            )}
          </div>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
          <h3 className="text-base font-semibold text-white mb-4">Recent Records</h3>
          <div className="space-y-3">
            {filteredRecords.slice(0, 4).map((rec) => (
              <div
                key={rec._id}
                className="p-3 rounded-lg bg-slate-800/60 border border-slate-800 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-medium text-slate-200">{rec.clientName}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {rec.workflowType} • ₹{Number(rec.amount).toLocaleString('en-IN')}
                  </p>
                </div>
                <span className="px-2.5 py-1 text-xs rounded-full bg-indigo-500/15 text-indigo-300 font-medium">
                  {rec.status}
                </span>
              </div>
            ))}

            {!loading && filteredRecords.length === 0 && (
              <p className="text-sm text-slate-400">
                No records found yet. Add a record from the Records tab.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}