import React from 'react';
import { UserCircle, Mail, ShieldCheck } from 'lucide-react';

export default function UserProfile({ currentUser }) {
  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="text-2xl font-bold text-white">My Profile</h1>
        <p className="text-sm text-slate-400">
          Your personal workspace account details and permissions.
        </p>
      </div>

      <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
            <UserCircle className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">{currentUser?.name}</h2>
            <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              {currentUser?.role || 'User'}
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800 space-y-2 text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <Mail className="w-4 h-4 text-slate-400" />
            <span>{currentUser?.email}</span>
          </div>
          <p className="text-xs text-slate-400 pt-2">
            Standard users can view dashboard metrics, add new workflow records, and update record statuses. Team management and workspace settings are restricted to Admin accounts.
          </p>
        </div>
      </div>
    </div>
  );
}