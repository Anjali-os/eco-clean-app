import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Layers, Sparkles, ShieldCheck, Truck, UserCircle2 } from 'lucide-react';
import Footer from '../components/Footer.jsx';
import SiteHeader from '../components/SiteHeader.jsx';

export default function HomePage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.12),transparent_20%),#f8fafc] text-slate-950">
            <SiteHeader />
            <header className="relative overflow-hidden px-4 pt-24 pb-12 lg:px-8">
                <div className="mx-auto max-w-7xl rounded-[32px] border border-slate-200/60 bg-white/90 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl lg:p-12">
                    <div className="grid gap-10 lg:grid-cols-[0.8fr_0.6fr] lg:items-center">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-3 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm shadow-emerald-100">
                                <Sparkles className="h-4 w-4" />
                                Premium Mock Waste Dashboard
                            </div>
                            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                                EcoClean brings municipal cleanup coordination to a premium, enterprise-ready dashboard.
                            </h1>
                            <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                                Explore role-specific workflows for citizens, collectors, and admins with modern reporting, live routes, analytics, and beautifully designed mock interaction.
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                <button
                                    onClick={() => navigate('/login')}
                                    className="inline-flex items-center justify-center gap-2 rounded-3xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
                                >
                                    Get started
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                                <button
                                    onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="inline-flex items-center justify-center gap-2 rounded-3xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                                >
                                    Learn how it works
                                </button>
                            </div>
                        </div>

                        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-emerald-500 via-teal-400 to-cyan-400 p-6 text-white shadow-2xl shadow-emerald-500/20">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.45),transparent_20%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.18),transparent_18%)]" />
                            <div className="relative grid gap-4">
                                <div className="rounded-3xl bg-white/10 p-5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm uppercase tracking-[0.2em] text-slate-100/75">Live total reports</span>
                                        <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] uppercase text-white/90">Mock data</span>
                                    </div>
                                    <p className="mt-4 text-5xl font-semibold">24</p>
                                </div>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    {[
                                        { label: 'Pending', value: '6' },
                                        { label: 'Assigned', value: '8' },
                                        { label: 'In Progress', value: '5' },
                                        { label: 'Completed', value: '13' }
                                    ].map((item) => (
                                        <div key={item.label} className="rounded-3xl bg-white/10 p-4 text-sm text-white shadow-lg shadow-black/10">
                                            <div className="text-slate-200/90">{item.label}</div>
                                            <div className="mt-2 text-3xl font-semibold">{item.value}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="space-y-20 px-4 lg:px-8">
                <section id="features" className="mx-auto max-w-7xl space-y-10">
                    <div className="grid gap-8 lg:grid-cols-3">
                        {[
                            {
                                title: 'Modern interface',
                                description: 'Glassmorphism cards, gradients, and responsive layouts for a polished enterprise feel.',
                                icon: ShieldCheck
                            },
                            {
                                title: 'Role-specific UX',
                                description: 'Citizen reporting, collector kanban workflows, and admin analytics in one product.',
                                icon: Layers
                            },
                            {
                                title: 'Mock-first design',
                                description: 'No external API keys needed: built from local data with premium SaaS visuals.',
                                icon: Truck
                            }
                        ].map((feature) => (
                            <div key={feature.title} className="glass-panel rounded-[28px] p-8 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/10">
                                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-emerald-500/15 text-emerald-400">
                                    <feature.icon className="h-6 w-6" />
                                </div>
                                <h2 className="mt-6 text-xl font-semibold text-slate-950">{feature.title}</h2>
                                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="how-it-works" className="mx-auto max-w-7xl rounded-[32px] border border-slate-200/60 bg-white/80 p-10 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">How it works</p>
                            <h2 className="mt-3 text-3xl font-semibold text-slate-950">Get started quickly with your role workflow</h2>
                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
                                Review the three core role experiences and jump into the dashboard with a single click.
                            </p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-3">
                            {['Citizen', 'Collector', 'Admin'].map((role) => (
                                <button
                                    key={role}
                                    onClick={() => navigate(`/login`)}
                                    className="rounded-3xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:border-emerald-300 hover:bg-emerald-50"
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        {[
                            {
                                step: '1',
                                title: 'Choose your role',
                                description: 'Select Citizen, Collector or Admin and sign in with demo credentials.'
                            },
                            {
                                step: '2',
                                title: 'Explore the workflow',
                                description: 'Use the dashboard features for reporting, routing, and analytics.'
                            },
                            {
                                step: '3',
                                title: 'Monitor progress',
                                description: 'Review live mock report status, KPIs, and collaboration tools.'
                            }
                        ].map((item) => (
                            <div key={item.step} className="rounded-[28px] bg-slate-950/95 p-7 text-white shadow-2xl shadow-slate-950/10">
                                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-emerald-500 text-slate-950 font-semibold">{item.step}</div>
                                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="role-sections" className="mx-auto max-w-7xl space-y-10">
                    <div className="grid gap-6 lg:grid-cols-3">
                        {[
                            {
                                role: 'Citizen',
                                description: 'Report waste with smart AI analysis, preview location, and submit cleanup tickets that earn rewards.',
                                icon: UserCircle2
                            },
                            {
                                role: 'Collector',
                                description: 'Manage routes in a kanban board, upload cleanup proof, and complete assigned tasks quickly.',
                                icon: Truck
                            },
                            {
                                role: 'Admin',
                                description: 'Monitor overall operations with charts, heatmaps, and assignment controls.',
                                icon: Layers
                            }
                        ].map((item) => (
                            <div key={item.role} className="glass-panel rounded-[28px] p-8 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/10">
                                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-emerald-500/15 text-emerald-400">
                                    <item.icon className="h-6 w-6" />
                                </div>
                                <h3 className="mt-6 text-2xl font-semibold text-slate-950">{item.role}</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
