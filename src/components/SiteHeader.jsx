import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export default function SiteHeader() {
    const location = useLocation();
    const isHome = location.pathname === '/' || location.pathname === '/home';

    return (
        <header className="sticky top-0 z-40 border-b border-slate-200/10 bg-white/90 backdrop-blur-xl shadow-sm shadow-slate-950/5">
            <div className="mx-auto flex flex-col gap-4 px-4 py-4 lg:max-w-7xl lg:flex-row lg:items-center lg:justify-between lg:px-8">
                <Link to="/" className="inline-flex items-center gap-3 text-lg font-semibold text-slate-950">
                    <ShieldCheck className="h-6 w-6 text-emerald-500" />
                    <span>EcoClean</span>
                </Link>

                <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                    <a href="#features" className="transition hover:text-slate-950">Features</a>
                    <a href="#how-it-works" className="transition hover:text-slate-950">How it works</a>
                    <a href="#role-sections" className="transition hover:text-slate-950">Roles</a>
                    <Link to="/login" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 transition hover:bg-slate-100">Login</Link>
                </nav>

                <div className="flex items-center gap-3">
                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                    >
                        {isHome ? 'Start demo' : 'Open dashboard'}
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </header>
    );
}
