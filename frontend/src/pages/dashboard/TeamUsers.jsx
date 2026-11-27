import React, { useState } from 'react';
import { UserPlus, Trash2, Shield } from 'lucide-react';

const initialMembers = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@rvflow.in',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Rohan Deshmukh',
    email: 'rohan@rvflow.in',
    role: 'Sales / CRM',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Sneha Kulkarni',
    email: 'sneha@rvflow.in',
    role: 'Operations',
    status: 'Active',
  },
];

export default function TeamUsers({ searchQuery = '' }) {
  const [members, setMembers] = useState(initialMembers);
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'Sales / CRM',
  });
  const [errorMsg, setErrorMsg] = useState('');

  const handleAddMember = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (form.name.trim().length < 2) {
      setErrorMsg('Member name must be at least 2 characters.');
      return;
    }
    if (!emailRegex.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setMembers((prev) => [
      {
        id: Date.now(),
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        status: 'Active',
      },
      ...prev,
    ]);

    setForm({ name: '', email: '', role: 'Sales / CRM' });
  };

  const handleRoleChange = (id, role) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, role } : m))
    );
  };

  const handleRemove = (id) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Team & Users</h1>
        <p className="text-sm text-slate-400">
          Manage workspace members, roles, and access permissions.
        </p>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-300 text-sm">
          {errorMsg}
        </div>
      )}

      <form
        onSubmit={handleAddMember}
        className="p-4 sm:p-5 rounded-xl bg-slate-900 border border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        <input
          type="text"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="px-3.5 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
        />

        <input
          type="email"
          placeholder="Email address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="px-3.5 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
        />

        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="px-3.5 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
        >
          <option value="Admin">Admin</option>
          <option value="Sales / CRM">Sales / CRM</option>
          <option value="Operations">Operations</option>
          <option value="Viewer">Viewer</option>
        </select>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Member</span>
        </button>
      </form>

      <div className="overflow-x-auto rounded-xl bg-slate-900 border border-slate-800">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-xs uppercase text-slate-400">
              <th className="py-3.5 px-4">Member</th>
              <th className="py-3.5 px-4">Email</th>
              <th className="py-3.5 px-4">Role</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-sm">
            {filteredMembers.map((m) => (
              <tr key={m.id} className="hover:bg-slate-800/40">
                <td className="py-3.5 px-4 font-medium text-white flex items-center gap-2">
                  <Shield className="w-4 h-4 text-indigo-400" />
                  <span>{m.name}</span>
                </td>
                <td className="py-3.5 px-4 text-slate-300">{m.email}</td>
                <td className="py-3.5 px-4">
                  <select
                    value={m.role}
                    onChange={(e) => handleRoleChange(m.id, e.target.value)}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Sales / CRM">Sales / CRM</option>
                    <option value="Operations">Operations</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-300">
                    {m.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => handleRemove(m.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    title="Remove member"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}

            {filteredMembers.length === 0 && (
              <tr>
                <td colSpan="5" className="py-8 px-4 text-center text-slate-400">
                  No team members match your filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}