import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, Moon, Search, SunMedium, Menu, ChevronDown, LogOut, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    });
};

const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
};

const roleLabel = {
    citizen: 'Citizen',
    collector: 'Collector',
    admin: 'Admin'
};

export default function Header({ onSidebarToggle, sidebarCollapsed, onMobileMenuToggle, isMobileMenuOpen }) {
    const { darkMode, setDarkMode } = useTheme();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setCurrentDate(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const userInitials = useMemo(() => user?.avatar || user?.name?.split(' ').map((part) => part.slice(0, 1)).join('').toUpperCase(), [user]);

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl shadow-2xl shadow-slate-950/10">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 lg:px-8">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onMobileMenuToggle}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/70 text-slate-200 transition hover:border-emerald-500/40 hover:text-white lg:hidden"
                    >
                        <Menu className="h-5 w-5" />
                    </button>

                    <button
                        type="button"
                        onClick={onSidebarToggle}
                        className="hidden h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/70 text-slate-200 transition hover:border-emerald-500/40 hover:text-white lg:inline-flex"
                        title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        <ChevronDown className={`h-5 w-5 transition-transform ${sidebarCollapsed ? 'rotate-90' : ''}`} />
                    </button>

                    <div className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-slate-900/70 px-4 py-3 shadow-card">
                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-400 text-white shadow-lg shadow-emerald-500/20">
                            <User className="h-5 w-5" />
                        </div>
                        <div className="text-left">
                            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">EcoClean</p>
                            <p className="text-sm font-semibold text-white">Smart municipal dashboard</p>
                        </div>
                    </div>
                </div>

                <div className="hidden flex-1 items-center gap-4 md:flex">
                    <label className="relative flex w-full max-w-xl items-center rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 shadow-card">
                        <Search className="h-4 w-4 text-slate-400" />
                        <input
                            type="search"
                            placeholder="Search reports, locations, users..."
                            className="ml-3 w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                        />
                    </label>
                    <div className="hidden rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-300 shadow-card sm:flex">
                        <span>{formatDate(currentDate)}</span>
                        <span className="mx-3 h-2 w-2 rounded-full bg-emerald-400" />
                        <span>{formatTime(currentDate)}</span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/70 text-slate-200 transition hover:border-emerald-500/40 hover:text-white"
                        title="Notifications"
                    >
                        <Bell className="h-5 w-5" />
                        <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-rose-500 text-[10px] font-semibold text-white leading-none">
                            3
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setDarkMode(!darkMode)}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/70 text-slate-200 transition hover:border-emerald-500/40 hover:text-white"
                        title="Toggle theme"
                    >
                        {darkMode ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </button>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setMenuOpen((value) => !value)}
                            className="inline-flex h-12 items-center gap-3 rounded-3xl border border-white/10 bg-slate-900/70 px-3.5 py-2 text-left transition hover:border-emerald-500/40"
                        >
                            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-400 text-sm font-semibold text-slate-950">
                                {userInitials}
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-sm font-semibold text-white">{user?.name}</p>
                                <p className="text-[11px] uppercase tracking-[0.24em] text-slate-400">{roleLabel[user?.role] || 'Guest'}</p>
                            </div>
                            <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {menuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/95 shadow-2xl shadow-slate-950/30 backdrop-blur-xl"
                                >
                                    <button
                                        type="button"
                                        onClick={() => {
                                            logout();
                                            navigate('/login');
                                        }}
                                        className="flex w-full items-center gap-2 px-4 py-3 text-sm text-slate-200 transition hover:bg-slate-900"
                                    >
                                        <LogOut className="h-4 w-4 text-rose-400" />
                                        Sign out
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </header>
    );
}
