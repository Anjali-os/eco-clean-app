import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, MapPin, Users, ShieldCheck, LogOut, UserCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const linksByRole = {
  citizen: [
    { to: '/citizen', label: 'Dashboard', icon: Home },
    { to: '/profile', label: 'Profile', icon: UserCircle2 }
  ],
  collector: [
    { to: '/collector', label: 'Dashboard', icon: Home },
    { to: '/profile', label: 'Profile', icon: UserCircle2 }
  ],
  admin: [
    { to: '/admin', label: 'Dashboard', icon: Home },
    { to: '/profile', label: 'Profile', icon: UserCircle2 }
  ]
};

export default function Sidebar({ collapsed }) {
  const { user, logout } = useAuth();
  const links = linksByRole[user?.role] || [];

  return (
    <aside className={`w-full max-w-[280px] ${collapsed ? 'hidden lg:block' : 'block'} rounded-3xl bg-white/80 border border-slate-200/70 shadow-xl backdrop-blur-xl`}>
      <div className="flex flex-col h-full p-6 gap-6">
        <div className="space-y-2">
          <div className="text-2xl font-bold text-slate-950">EcoClean</div>
          <p className="text-sm text-slate-500">Smart municipal waste platform.</p>
        </div>

        <div className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive ? 'bg-emerald-500 text-white' : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="mt-auto border-t border-slate-200/70 pt-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white font-bold">
              {user?.avatar || 'U'}
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">{user?.name}</div>
              <div className="text-xs text-slate-500">{user?.role?.toUpperCase()}</div>
            </div>
          </div>

          <button
            onClick={logout}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
