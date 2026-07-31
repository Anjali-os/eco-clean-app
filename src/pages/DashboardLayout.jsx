import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Footer from '../components/Footer.jsx';

export default function DashboardLayout() {
  const { user } = useAuth();
  const { reports } = useData();
  const pendingCount = reports.filter((report) => report.status !== 'Completed').length;
  const completedCount = reports.filter((report) => report.status === 'Completed').length;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.14)_0%,_rgba(14,165,233,0.08)_25%,_rgba(15,23,42,0.03)_100%)] text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
          <Sidebar />
          <main className="space-y-6">
            <header className="rounded-[2rem] border border-slate-700/40 bg-slate-950/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-emerald-400/90">EcoClean Dashboard</p>
                  <h1 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                    Welcome back, {user?.name}
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
                    Manage your city cleanup workflow, monitor live reports, and keep the municipal sanitation operation running smoothly.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-3xl bg-white/5 border border-white/10 p-4 text-sm">
                    <div className="text-slate-300 text-[10px] uppercase tracking-[0.3em]">Role</div>
                    <div className="mt-2 font-semibold text-white">{user?.role}</div>
                  </div>
                  <div className="rounded-3xl bg-white/5 border border-white/10 p-4 text-sm">
                    <div className="text-slate-300 text-[10px] uppercase tracking-[0.3em]">Pending</div>
                    <div className="mt-2 font-semibold text-emerald-300">{pendingCount}</div>
                  </div>
                  <div className="rounded-3xl bg-white/5 border border-white/10 p-4 text-sm">
                    <div className="text-slate-300 text-[10px] uppercase tracking-[0.3em]">Completed</div>
                    <div className="mt-2 font-semibold text-sky-300">{completedCount}</div>
                  </div>
                </div>
              </div>
            </header>

            <Topbar
              title={`Your ${user?.role} workspace`}
              subtitle={`Manage reports, assignments and progress from one dashboard`}
            />

            <section className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-[0_20px_80px_rgba(15,23,42,0.09)] backdrop-blur-xl sm:p-6">
              <Outlet />
            </section>
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
}
