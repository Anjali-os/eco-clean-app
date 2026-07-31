import React from 'react';
import { Shield, User, Truck, Award, Settings, Bell, Sparkles, MapPin } from 'lucide-react';

export default function Navbar({ currentRole, setRole, userPoints, onOpenConfig, unreadNotificationsCount, onOpenNotifications }) {
  return (
    <header className="sticky top-0 z-40 bg-[#0a0f1d]/85 backdrop-blur-md border-b border-white/10 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Sparkles className="w-6 h-6 text-black" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent leading-none">
              EcoClean AI
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-0.5">Smart Municipal Waste System</p>
          </div>
        </div>

        {/* Dynamic Role Switcher Tabs */}
        <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-white/10 shadow-inner">
          <button
            onClick={() => setRole('citizen')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
              currentRole === 'citizen'
                ? 'bg-emerald-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Citizen</span>
          </button>

          <button
            onClick={() => setRole('collector')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
              currentRole === 'collector'
                ? 'bg-amber-500 text-slate-950 font-semibold shadow-md shadow-amber-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Collector</span>
          </button>

          <button
            onClick={() => setRole('admin')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
              currentRole === 'admin'
                ? 'bg-sky-500 text-slate-950 font-semibold shadow-md shadow-sky-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Admin</span>
          </button>
        </div>

        {/* Quick Action Badges & Config */}
        <div className="flex items-center gap-3">
          
          {/* User Points Badge */}
          <div className="hidden sm:flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs font-mono text-emerald-400">
            <Award className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>{userPoints} PTS</span>
          </div>

          {/* Notifications Button */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white transition-all"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-bounce">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Settings / Config Modal Button */}
          <button
            onClick={onOpenConfig}
            className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white transition-all"
            title="Firebase & API Settings"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

      </div>
    </header>
  );
}
