import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import { User2, MapPin, Sparkles, ShieldCheck } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const { reports } = useData();

  const userReports = reports.filter((report) => report.reportedById === user.id);
  const completedReports = userReports.filter((report) => report.status === 'Completed').length;
  const activeReports = userReports.length - completedReports;

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-3xl border border-white/10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500 text-3xl font-bold text-slate-950">
              {user.avatar}
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Account</p>
              <h2 className="text-3xl font-bold text-white">{user.name}</h2>
              <p className="text-sm text-slate-400">{user.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-950/90 p-4 text-center border border-white/10">
              <p className="text-sm text-slate-400">Role</p>
              <p className="mt-2 text-lg font-semibold text-white capitalize">{user.role}</p>
            </div>
            <div className="rounded-3xl bg-slate-950/90 p-4 text-center border border-white/10">
              <p className="text-sm text-slate-400">Reports</p>
              <p className="mt-2 text-lg font-semibold text-white">{userReports.length}</p>
            </div>
            <div className="rounded-3xl bg-slate-950/90 p-4 text-center border border-white/10">
              <p className="text-sm text-slate-400">Completed</p>
              <p className="mt-2 text-lg font-semibold text-white">{completedReports}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
          <div className="flex items-center gap-3 text-emerald-400">
            <User2 className="w-5 h-5" />
            <h3 className="text-sm font-semibold text-white">Your Profile</h3>
          </div>
          <p className="text-sm text-slate-400">Keep track of your account identity and reports from the EcoClean MVP.</p>
          <div className="space-y-2 text-sm text-slate-300">
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400" /> {user.location}</div>
            <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-slate-400" /> {activeReports} active support requests</div>
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-slate-400" /> Mock login session with local storage persistence</div>
          </div>
        </div>
        <div className="glass-panel p-5 rounded-3xl border border-white/10">
          <h3 className="text-sm font-semibold text-white">Safety Notes</h3>
          <p className="mt-3 text-sm text-slate-400">This MVP uses local mock data and client-side routing only. No external authentication or API services are required to run the dashboard.</p>
        </div>
      </div>
    </div>
  );
}
