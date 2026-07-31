import React from 'react';
import { Moon, SunMedium, Bell } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Topbar({ title, subtitle }) {
  const { darkMode, setDarkMode } = useTheme();
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-emerald-600">Dashboard</p>
        <h1 className="text-3xl font-semibold text-slate-950 dark:text-white mt-2">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-900 shadow-sm transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100"
        >
          {darkMode ? <SunMedium className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        <button className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-white shadow-sm transition hover:bg-emerald-600">
          <Bell className="w-5 h-5" />
        </button>
        <div className="hidden md:flex flex-col text-right">
          <span className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name}</span>
          <span className="text-xs text-slate-500 dark:text-slate-400">{user?.role}</span>
        </div>
      </div>
    </div>
  );
}
