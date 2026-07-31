import React, { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { ShieldCheck, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Footer from '../components/Footer.jsx';

const demoAccounts = [
  { role: 'citizen', label: 'Citizen', email: 'citizen@test.com', password: 'Citizen123' },
  { role: 'collector', label: 'Collector', email: 'collector@test.com', password: 'Collector123' },
  { role: 'admin', label: 'Admin', email: 'admin@test.com', password: 'Admin123' }
];

export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [role, setRole] = useState('citizen');
  const [locationValue, setLocationValue] = useState('Connaught Place, Delhi');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { user, login, signUp } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || `/${user?.role || 'citizen'}`;

  if (user) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (mode === 'login') {
      const result = login({ email, password });
      if (!result.success) {
        setError(result.message);
        addToast({ title: 'Login failed', message: result.message, type: 'error' });
        return;
      }
      addToast({ title: 'Welcome back!', message: 'You have successfully signed in.', type: 'success' });
      setError('');
      const targetRole = result.user?.role || 'citizen';
      navigate(`/${targetRole}`, { replace: true });
      return;
    }

    const result = signUp({ name, email, password, role, location: locationValue });
    if (!result.success) {
      setError(result.message);
      addToast({ title: 'Signup failed', message: result.message, type: 'error' });
      return;
    }
    addToast({ title: 'Account created', message: 'Your new account is ready. Redirecting to dashboard.', type: 'success' });
    setError('');
    navigate(`/${result.user?.role || role}`, { replace: true });
  };

  const fillDemoCredentials = (account) => {
    setEmail(account.email);
    setPassword(account.password);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.2),transparent_30%),linear-gradient(135deg,_#f5fff8_0%,_#eefbf4_100%)] px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center justify-between gap-4 rounded-[2rem] border border-transparent bg-white/90 p-4 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur sm:p-6">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-950/95 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="flex items-center gap-3 rounded-3xl bg-slate-900/80 px-4 py-3 text-sm text-white shadow-sm">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`rounded-full px-4 py-2 transition ${mode === 'login' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`rounded-full px-4 py-2 transition ${mode === 'signup' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
            >
              Sign up
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-emerald-100 bg-white/90 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
              <Sparkles className="h-4 w-4" />
              EcoClean mock workspace
            </div>
            <h1 className="mt-6 text-4xl font-semibold text-slate-950 sm:text-5xl">
              {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              {mode === 'login'
                ? 'Use your demo credentials or sign in with an existing account to access role-specific dashboards.'
                : 'Register a new mock account for citizen, collector, or admin access. No external API key required.'}
            </p>
            <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Demo access
              </div>
              <div className="mt-4 space-y-3">
                {demoAccounts.map((account) => (
                  <button
                    key={account.role}
                    type="button"
                    onClick={() => fillDemoCredentials(account)}
                    className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-emerald-300 hover:shadow-md"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-slate-900">{account.label}</span>
                      <span className="text-xs text-slate-500">{account.email}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_20px_60px_rgba(2,6,23,0.3)] sm:p-10">
            <div className="mb-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">{mode === 'login' ? 'Welcome back' : 'Join the community'}</p>
              <h2 className="mt-3 text-3xl font-semibold">{mode === 'login' ? 'Login to continue' : 'Sign up now'}</h2>
              <p className="mt-2 text-sm text-slate-400">{mode === 'login' ? 'Enter your credentials to access the dashboard.' : 'Register so you can track points and unlock rewards.'}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === 'signup' && (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-300">Full name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Sara Green"
                      required
                      className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-300">Role</label>
                    <select
                      value={role}
                      onChange={(event) => setRole(event.target.value)}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="citizen">Citizen</option>
                      <option value="collector">Collector</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-300">Location</label>
                    <input
                      type="text"
                      value={locationValue}
                      onChange={(event) => setLocationValue(event.target.value)}
                      placeholder="Connaught Place, Delhi"
                      className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </>
              )}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="email@example.com"
                  required
                  className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              {error && <p className="text-sm text-rose-400">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
          <h1 className="mt-6 text-4xl font-semibold text-slate-950 sm:text-5xl">
            Keep every neighborhood clean with a guided, mock-first dashboard.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            Sign in as a citizen, collector, or admin to explore a responsive local dashboard built entirely from mock data and local state.
          </p>
          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Demo access
            </div>
            <div className="mt-4 space-y-3">
              {demoAccounts.map((account) => (
                <button
                  key={account.role}
                  type="button"
                  onClick={() => fillDemoCredentials(account)}
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-emerald-300 hover:shadow-md"
                >
                  <span>
                    <span className="block text-sm font-semibold text-slate-900">{account.label}</span>
                    <span className="text-xs text-slate-500">{account.email}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_20px_60px_rgba(2,6,23,0.3)] sm:p-10">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Sign in</p>
            <h2 className="mt-3 text-3xl font-semibold">Access your role-based dashboard</h2>
            <p className="mt-2 text-sm text-slate-400">All credentials below are mock-only and work offline.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">Email</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="email@example.com"
                required
                className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">Password</label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
                className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            {error && <p className="text-sm text-rose-400">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-4">
            <h3 className="text-sm font-semibold text-emerald-400">Mock credentials</h3>
            <div className="mt-3 space-y-2 text-sm text-slate-300">
              {demoAccounts.map((account) => (
                <div key={account.role} className="rounded-2xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                  <p className="font-semibold capitalize text-white">{account.label}</p>
                  <p>Email: <span className="text-emerald-400">{account.email}</span></p>
                  <p>Password: <span className="text-emerald-400">{account.password}</span></p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div >
  );
}
