import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export default function SiteHeader() {
    const location = useLocation();
    const isHome = location.pathname === '/' || location.pathname === '/home';

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/10 bg-white/95 backdrop-blur-3xl shadow-2xl shadow-slate-950/10">
            <div className="mx-auto flex flex-col gap-4 px-4 py-4 lg:max-w-7xl lg:flex-row lg:items-center lg:justify-between lg:px-8">
                <div className="flex items-center gap-4">
                    <Link to="/" className="inline-flex items-center gap-3 rounded-3xl bg-slate-950/95 px-4 py-3 text-lg font-semibold text-white shadow-lg shadow-slate-950/10 transition hover:bg-slate-900">
                        <ShieldCheck className="h-6 w-6 text-emerald-400" />
                        <span>EcoClean</span>
                    </Link>
                    <span className="hidden rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-emerald-700 sm:inline-flex">
                        Municipal SaaS preview
                    </span>
                </div>

                <nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-700">
                    <Link to={{ pathname: '/home', hash: '#features' }} className="rounded-full px-4 py-2 transition hover:bg-slate-100 hover:text-slate-950">Features</Link>
                    <Link to={{ pathname: '/home', hash: '#how-it-works' }} className="rounded-full px-4 py-2 transition hover:bg-slate-100 hover:text-slate-950">How it works</Link>
                    <Link to={{ pathname: '/home', hash: '#role-sections' }} className="rounded-full px-4 py-2 transition hover:bg-slate-100 hover:text-slate-950">Roles</Link>
                    <Link to="/login" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 transition hover:bg-slate-100">Login</Link>
                </nav>

                <div className="flex items-center gap-3">
                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:opacity-95"
                    >
                        {isHome ? 'Start demo' : 'Open dashboard'}
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </header>
    );
}
