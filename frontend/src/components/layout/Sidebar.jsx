import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Layers, Users, Settings, UserCircle, X } from 'lucide-react';

export default function Sidebar({ isOpen, onClose, currentUser }) {
  const isAdmin = currentUser?.role === 'Admin';

  const navItems = isAdmin
    ? [
        { to: '/', label: 'Admin Overview', icon: LayoutDashboard },
        { to: '/records', label: 'All Records', icon: Layers },
        { to: '/team', label: 'Team & Users', icon: Users },
        { to: '/settings', label: 'Settings', icon: Settings },
      ]
    : [
        { to: '/', label: 'User Dashboard', icon: LayoutDashboard },
        { to: '/records', label: 'My Records', icon: Layers },
        { to: '/profile', label: 'My Profile', icon: UserCircle },
      ];

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-slate-900 border-r border-slate-800 text-slate-100 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-white">
              RV Flow SaaS
            </h2>
            <p className="text-xs text-indigo-400 font-medium">
              {isAdmin ? 'Admin Console' : 'User Workspace'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}