import React from 'react';
import { Moon, SunMedium, Bell } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Topbar({ title, subtitle }) {
  const { darkMode, setDarkMode } = useTheme();
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200/80 bg-white/80 p-5 shadow-[0_10px_35px_rgba(15,23,42,0.06)] backdrop-blur md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-emerald-600">Dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-900 shadow-sm transition hover:bg-slate-200"
        >
          {darkMode ? <SunMedium className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        <button className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-white shadow-sm transition hover:bg-emerald-600">
          <Bell className="w-5 h-5" />
        </button>
        <div className="hidden md:flex flex-col text-right">
          <span className="text-sm font-semibold text-slate-900">{user?.name}</span>
          <span className="text-xs text-slate-500">{user?.role}</span>
        </div>
      </div>
    </div>
  );
}
