import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Trash2, CheckCircle, Clock, Sparkles } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';

export default function RecordsList({ searchQuery = '', currentUser }) {
  const [records, setRecords] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({
    clientName: '',
    workflowType: 'CRM Lead',
    amount: '',
    status: 'New',
  });

  const isAdmin = currentUser?.role === 'Admin';

  const fetchRecords = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const res = await axiosInstance.get('/records', {
        params: {
          search: searchQuery,
          status: statusFilter,
        },
      });
      setRecords(res.data.data || []);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to load records from server.');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, statusFilter]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const handleAddRecord = async (e) => {
    e.preventDefault();
    if (!formData.clientName.trim() || !formData.amount) return;

    try {
      setSubmitting(true);
      setErrorMsg('');
      const res = await axiosInstance.post('/records', {
        clientName: formData.clientName.trim(),
        workflowType: formData.workflowType,
        amount: Number(formData.amount),
        status: formData.status,
      });

      setRecords((prev) => [res.data.data, ...prev]);
      setFormData({
        clientName: '',
        workflowType: 'CRM Lead',
        amount: '',
        status: 'New',
      });
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to create record.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      setErrorMsg('');
      const res = await axiosInstance.patch(`/records/${id}`, { status: nextStatus });
      setRecords((prev) =>
        prev.map((item) => (item._id === id ? res.data.data : item))
      );
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to update record status.');
    }
  };

  const handleDelete = async (id) => {
    try {
      setErrorMsg('');
      await axiosInstance.delete(`/records/${id}`);
      setRecords((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to delete record.');
    }
  };

  const totalPipelineValue = records.reduce((sum, r) => sum + Number(r.amount || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {isAdmin ? 'All Workspace Records' : 'My Workflow Records'}
          </h1>
          <p className="text-sm text-slate-400">
            {isAdmin
              ? 'Viewing and managing records across all workspace accounts.'
              : `Showing personal records for ${currentUser?.name || 'your account'}.`}
          </p>
        </div>
        <div className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm">
          <span className="text-slate-400">Filtered Value: </span>
          <span className="font-semibold text-emerald-400">
            ₹{totalPipelineValue.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-300 text-sm">
          {errorMsg}
        </div>
      )}

      <form
        onSubmit={handleAddRecord}
        className="p-4 sm:p-5 rounded-xl bg-slate-900 border border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
      >
        <input
          type="text"
          placeholder="Client / Business name"
          value={formData.clientName}
          onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
          className="px-3.5 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
        />

        <select
          value={formData.workflowType}
          onChange={(e) => setFormData({ ...formData, workflowType: e.target.value })}
          className="px-3.5 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
        >
          <option value="CRM Lead">CRM Lead</option>
          <option value="Booking Portal">Booking Portal</option>
          <option value="Inventory App">Inventory App</option>
          <option value="Employee Dashboard">Employee Dashboard</option>
        </select>

        <input
          type="number"
          placeholder="Value (₹)"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          className="px-3.5 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
        />

        <select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          className="px-3.5 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
        >
          <option value="New">New</option>
          <option value="In Progress">In Progress</option>
          <option value="Closed">Closed</option>
        </select>

        <button
          type="submit"
          disabled={submitting}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{submitting ? 'Saving...' : 'Add Record'}</span>
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        {['All', 'New', 'In Progress', 'Closed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setStatusFilter(tab)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              statusFilter === tab
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl bg-slate-900 border border-slate-800">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-xs uppercase text-slate-400">
              <th className="py-3.5 px-4">Client / Entry</th>
              <th className="py-3.5 px-4">Module</th>
              {isAdmin && <th className="py-3.5 px-4">Created By</th>}
              <th className="py-3.5 px-4">Value</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-sm">
            {loading ? (
              <tr>
                <td
                  colSpan={isAdmin ? 6 : 5}
                  className="py-8 px-4 text-center text-slate-400"
                >
                  Loading records...
                </td>
              </tr>
            ) : (
              records.map((item) => (
                <tr key={item._id} className="hover:bg-slate-800/40">
                  <td className="py-3.5 px-4 font-medium text-white">
                    {item.clientName}
                  </td>
                  <td className="py-3.5 px-4 text-slate-300">{item.workflowType}</td>
                  {isAdmin && (
                    <td className="py-3.5 px-4 text-indigo-300 text-xs font-medium">
                      {item.owner || 'User'}
                    </td>
                  )}
                  <td className="py-3.5 px-4 font-semibold text-emerald-400">
                    ₹{Number(item.amount).toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={item.status}
                      onChange={(e) => handleStatusChange(item._id, e.target.value)}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}

            {!loading && records.length === 0 && (
              <tr>
                <td
                  colSpan={isAdmin ? 6 : 5}
                  className="py-8 px-4 text-center text-slate-400"
                >
                  No records found for this account yet. Add a record above.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-400">
        {statusFilter === 'Closed' ? (
          <CheckCircle className="w-4 h-4 text-emerald-400" />
        ) : statusFilter === 'In Progress' ? (
          <Clock className="w-4 h-4 text-amber-400" />
        ) : (
          <Sparkles className="w-4 h-4 text-indigo-400" />
        )}
        <span>
          {isAdmin
            ? 'Admin mode: Showing records across all users.'
            : 'User mode: Showing only your personal records.'}
        </span>
      </div>
    </div>
  );
}