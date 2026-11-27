import React, { useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';

export default function Settings() {
  const [workspaceName, setWorkspaceName] = useState('RV Flow SaaS');
  const [defaultMode, setDefaultMode] = useState('CRM & Lead Pipeline');
  const [supportEmail, setSupportEmail] = useState('support@rvflow.in');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Workspace Settings</h1>
        <p className="text-sm text-slate-400">
          Customize your SaaS or client demo brand name and default workflow.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="p-5 sm:p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4"
      >
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Workspace / Brand Name
          </label>
          <input
            type="text"
            value={workspaceName}
            onChange={(e) => setWorkspaceName(e.target.value)}
            className="w-full px-3.5 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Primary Use Case Mode
          </label>
          <select
            value={defaultMode}
            onChange={(e) => setDefaultMode(e.target.value)}
            className="w-full px-3.5 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
          >
            <option value="CRM & Lead Pipeline">CRM & Lead Pipeline</option>
            <option value="Inventory & Stock Control">Inventory & Stock Control</option>
            <option value="Appointment & Booking System">Appointment & Booking System</option>
            <option value="Staff & Task Operations">Staff & Task Operations</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Notifications / Support Email
          </label>
          <input
            type="email"
            value={supportEmail}
            onChange={(e) => setSupportEmail(e.target.value)}
            className="w-full px-3.5 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Settings</span>
          </button>

          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" />
              <span>Settings updated</span>
            </span>
          )}
        </div>
      </form>
    </div>
  );
}