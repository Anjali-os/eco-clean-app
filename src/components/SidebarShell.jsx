import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, MapPin, Users, ShieldCheck, UserCircle2, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
    { to: '/citizen', label: 'Dashboard', icon: Home, role: 'citizen' },
    { to: '/collector', label: 'Dashboard', icon: Home, role: 'collector' },
    { to: '/admin', label: 'Dashboard', icon: Home, role: 'admin' },
    { to: '/profile', label: 'Profile', icon: UserCircle2, role: 'citizen' },
    { to: '/profile', label: 'Profile', icon: UserCircle2, role: 'collector' },
    { to: '/profile', label: 'Profile', icon: UserCircle2, role: 'admin' }
];

export default function SidebarShell({ collapsed }) {
    const { user, logout } = useAuth();
    const items = navItems.filter((item) => item.role === user?.role);

    return (
        <aside className={`fixed inset-y-0 left-0 z-40 flex w-full max-w-[320px] flex-col overflow-hidden border-r border-white/10 bg-slate-950/90 shadow-2xl shadow-slate-950/20 transition-transform duration-500 lg:relative lg:translate-x-0 ${collapsed ? '-translate-x-full lg:translate-x-0' : 'translate-x-0'}`}>
            <div className="flex flex-col gap-6 p-6 pt-8">
                <div className="rounded-[28px] bg-gradient-to-br from-emerald-500 to-teal-400 px-5 py-5 text-white shadow-lg shadow-emerald-500/20">
                    <div className="text-sm uppercase tracking-[0.28em] text-emerald-100/90">EcoClean</div>
                    <div className="mt-3 text-xl font-semibold">Waste Intelligence</div>
                    <p className="mt-2 text-sm text-emerald-100/80">Smart city sanitation control.</p>
                </div>

                <nav className="space-y-2">
                    {items.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) => `group flex items-center gap-3 rounded-3xl px-4 py-4 text-sm font-medium transition ${isActive ? 'bg-emerald-500/15 text-white ring-1 ring-emerald-400/30 shadow-lg shadow-emerald-400/5' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                            >
                                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-3xl ${item.to === '/profile' ? 'bg-slate-900/80' : 'bg-slate-800/70'} text-slate-200 transition group-hover:bg-emerald-500/20`}>
                                    <Icon className="h-5 w-5" />
                                </span>
                                <span>{item.label}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-auto border-t border-white/10 p-6">
                <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-card">
                    <div className="grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-400 text-slate-950 font-bold">
                        {user?.avatar}
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-white">{user?.name}</p>
                        <p className="text-xs uppercase tracking-[0.24em] text-emerald-300">{user?.role}</p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={logout}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-3xl bg-slate-800/80 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
                >
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    Sign out
                </button>
            </div>
        </aside>
    );
}
