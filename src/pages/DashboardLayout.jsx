import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';

export default function DashboardLayout() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#f7fff9_0%,_#eefbf3_100%)] text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
          <Sidebar />
          <div className="space-y-6">
            <Topbar
              title={`Welcome back, ${user?.name}`}
              subtitle={`Your ${user?.role} workspace`}
            />
            <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-6">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
