import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';

export default function DashboardLayout() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-6 lg:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-[280px_1fr] gap-6">
          <Sidebar />
          <div className="space-y-6">
            <Topbar
              title={`Welcome back, ${user?.name}`}
              subtitle={`Your ${user?.role} workspace`}
            />
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
