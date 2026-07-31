import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { LogOut, UserPlus, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <footer className="border-t border-slate-200/20 bg-slate-950/95 text-slate-300 backdrop-blur-xl">
      <div className="mx-auto flex flex-col gap-8 px-4 py-10 lg:max-w-7xl lg:px-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl space-y-4">
          <div className="flex items-center gap-3 text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-[0.3em]">EcoClean</span>
          </div>
          <p className="text-sm leading-7 text-slate-400">
            EcoClean is a premium mock municipal waste dashboard designed to help citizens, collectors, and admins collaborate on cleaner neighborhoods.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link to={{ pathname: '/home', hash: '#features' }} className="rounded-3xl bg-slate-900/70 px-4 py-3 text-sm text-white transition hover:bg-slate-900">
              Features
            </Link>
            <Link to={{ pathname: '/home', hash: '#how-it-works' }} className="rounded-3xl bg-slate-900/70 px-4 py-3 text-sm text-white transition hover:bg-slate-900">
              How it works
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <h3 className="text-sm uppercase tracking-[0.3em] text-slate-400">Product</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <Link to={{ pathname: '/home', hash: '#features' }} className="transition hover:text-white">Overview</Link>
              </li>
              <li>
                <Link to={{ pathname: '/home', hash: '#how-it-works' }} className="transition hover:text-white">Workflow</Link>
              </li>
              <li>
                <Link to={{ pathname: '/home', hash: '#role-sections' }} className="transition hover:text-white">Role modules</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-[0.3em] text-slate-400">Resources</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <Link to="/login" className="transition hover:text-white">Login</Link>
              </li>
              <li>
                <button onClick={() => navigate('/login')} className="transition hover:text-white">
                  Sign up
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-[0.3em] text-slate-400">Account</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              {user ? (
                <>
                  <div className="rounded-3xl bg-slate-900/80 p-3">
                    Signed in as <span className="font-semibold text-white">{user.name}</span>
                  </div>
                  <button onClick={handleLogout} className="inline-flex items-center gap-2 rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => navigate('/login')} className="inline-flex items-center gap-2 rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                    <ArrowRight className="h-4 w-4" /> Login
                  </button>
                  <button onClick={() => navigate('/login')} className="inline-flex items-center gap-2 rounded-3xl bg-slate-900/80 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800">
                    <UserPlus className="h-4 w-4" /> Sign up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs uppercase tracking-[0.24em] text-slate-500">
        © 2026 EcoClean. Designed for modern community waste management.
      </div>
    </footer>
  );
}
