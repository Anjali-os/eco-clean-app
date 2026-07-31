import React, { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

const credentials = [
  { role: 'citizen', email: 'citizen@test.com', password: 'Citizen123' },
  { role: 'collector', email: 'collector@test.com', password: 'Collector123' },
  { role: 'admin', email: 'admin@test.com', password: 'Admin123' }
];

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { user, login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || `/${user?.role || 'citizen'}`;

  if (user) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = login({ email, password });
    if (!result.success) {
      setError(result.message);
      addToast({ title: 'Login failed', message: result.message, type: 'error' });
      return;
    }
    addToast({ title: 'Welcome back!', message: 'You have successfully signed in.', type: 'success' });
    setError('');
    const targetRole = credentials.find((item) => item.email === email)?.role || 'citizen';
    navigate(`/${targetRole}`, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.18),transparent_27%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.12),transparent_25%),#f8fafc] text-slate-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl rounded-[2rem] bg-white/95 p-10 shadow-2xl ring-1 ring-slate-200">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">EcoClean MVP</p>
          <h1 className="mt-4 text-4xl font-bold text-slate-950">Sign in to continue</h1>
          <p className="mt-2 text-sm text-slate-500">Use the mock credentials below to access your role-specific dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="email@example.com"
              required
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>
          {error && <p className="text-sm text-rose-500">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-3xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700"
          >
            Sign In
          </button>
        </form>

        <div className="mt-10 rounded-3xl bg-slate-900 p-5 text-slate-100">
          <h2 className="text-sm font-semibold text-emerald-300">Mock Credentials</h2>
          <div className="mt-4 grid gap-3 text-sm text-slate-200">
            {credentials.map((item) => (
              <div key={item.role} className="rounded-3xl border border-white/10 bg-slate-950 p-3">
                <p className="font-semibold text-slate-100 capitalize">{item.role}</p>
                <p>Email: <span className="font-medium text-emerald-300">{item.email}</span></p>
                <p>Password: <span className="font-medium text-emerald-300">{item.password}</span></p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
