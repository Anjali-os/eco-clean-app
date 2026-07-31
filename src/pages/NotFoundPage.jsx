import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.15),transparent_35%),#f8fafc] px-4 py-10">
            <div className="w-full max-w-lg rounded-[2rem] border border-slate-200 bg-white/90 p-8 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">404</p>
                <h1 className="mt-4 text-3xl font-semibold text-slate-950">Page not found</h1>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                    The route you tried to open is not available in this mock workspace. Return to the dashboard to continue exploring.
                </p>
                <Link
                    to="/login"
                    className="mt-6 inline-flex rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                    Go back home
                </Link>
            </div>
        </div>
    );
}
