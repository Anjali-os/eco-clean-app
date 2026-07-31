import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import { User2, MapPin, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import { useToast } from '../context/ToastContext.jsx';

export default function ProfilePage() {
  const { user, updateProfile, redeemRewards } = useAuth();
  const { reports } = useData();
  const { addToast } = useToast();
  const [editMode, setEditMode] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', location: '' });

  useEffect(() => {
    if (user) {
      setFormState({ name: user.name || '', email: user.email || '', location: user.location || '' });
    }
  }, [user]);

  if (!user) {
    return <div className="text-slate-200">Please sign in to access your profile.</div>;
  }

  const userReports = reports.filter((report) => report.reportedById === user.id);
  const completedReports = userReports.filter((report) => report.status === 'Completed').length;
  const activeReports = userReports.length - completedReports;
  const nextRewardPoints = 100 - (user.points % 100);

  const handleProfileSubmit = (event) => {
    event.preventDefault();
    updateProfile(formState);
    setEditMode(false);
    addToast({ title: 'Profile saved', message: 'Your profile changes have been updated.', type: 'success' });
  };

  const handleRedeem = () => {
    const result = redeemRewards(100);
    if (!result.success) {
      addToast({ title: 'Cannot redeem', message: result.message, type: 'error' });
      return;
    }
    addToast({ title: 'Reward unlocked', message: `You now have ${result.rewardsUnlocked} unlocked reward(s).`, type: 'success' });
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-3xl border border-white/10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500 text-3xl font-bold text-slate-950">
              {user.avatar}
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Account</p>
              <h2 className="text-3xl font-bold text-white">{user.name}</h2>
              <p className="text-sm text-slate-400">{user.email}</p>
            </div>
          </div>
          <button
            onClick={() => setEditMode((value) => !value)}
            className="rounded-3xl bg-slate-900/90 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            {editMode ? 'Cancel edit' : 'Edit profile'}
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-slate-950/90 p-5 text-center border border-white/10">
            <p className="text-sm text-slate-400">Role</p>
            <p className="mt-2 text-lg font-semibold text-white capitalize">{user.role}</p>
          </div>
          <div className="rounded-3xl bg-slate-950/90 p-5 text-center border border-white/10">
            <p className="text-sm text-slate-400">Reports</p>
            <p className="mt-2 text-lg font-semibold text-white">{userReports.length}</p>
          </div>
          <div className="rounded-3xl bg-slate-950/90 p-5 text-center border border-white/10">
            <p className="text-sm text-slate-400">Completed</p>
            <p className="mt-2 text-lg font-semibold text-white">{completedReports}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-panel p-6 rounded-3xl border border-white/10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Profile Details</h3>
              <p className="text-sm text-slate-400">Update your account info and verify your reward status.</p>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-emerald-300">Points</span>
          </div>

          {!editMode ? (
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div className="rounded-3xl bg-slate-900/70 p-4 border border-white/10">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Full name</p>
                <p className="mt-2 text-sm text-white font-semibold">{user.name}</p>
              </div>
              <div className="rounded-3xl bg-slate-900/70 p-4 border border-white/10">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Email</p>
                <p className="mt-2 text-sm text-white font-semibold">{user.email}</p>
              </div>
              <div className="rounded-3xl bg-slate-900/70 p-4 border border-white/10">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Location</p>
                <p className="mt-2 text-sm text-white font-semibold">{user.location}</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleProfileSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300">Full name</label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300">Email</label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300">Location</label>
                <input
                  type="text"
                  value={formState.location}
                  onChange={(e) => setFormState((prev) => ({ ...prev, location: e.target.value }))}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <button className="rounded-3xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                Save edits
              </button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-white/10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white">Rewards Hub</h3>
                <p className="text-sm text-slate-400">Convert points into unlocked rewards.</p>
              </div>
              <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-emerald-300">Unlocked: {user.rewardsUnlocked || 0}</div>
            </div>

            <div className="mt-6 rounded-3xl bg-slate-900/80 p-5 border border-white/10">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Available points</span>
                <span className="text-white font-semibold">{user.points}</span>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-emerald-400" style={{ width: `${(user.points % 100)}%` }} />
              </div>
              <p className="mt-3 text-xs text-slate-400">{nextRewardPoints === 100 ? 'Ready for next reward' : `${nextRewardPoints} points away from next reward`}</p>
              <button
                onClick={handleRedeem}
                className="mt-5 w-full rounded-3xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Unlock reward for 100 points
              </button>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
            <div className="flex items-center gap-3 text-emerald-400">
              <Sparkles className="w-5 h-5" />
              <h3 className="text-sm font-semibold text-white">Overview</h3>
            </div>
            <div className="grid gap-3 text-sm text-slate-300">
              <div className="rounded-3xl bg-slate-900/80 p-4 border border-white/10">
                <div className="flex items-center justify-between">
                  <span>Points total</span>
                  <span className="font-semibold text-white">{user.points}</span>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-4 border border-white/10">
                <div className="flex items-center justify-between">
                  <span>Rewards unlocked</span>
                  <span className="font-semibold text-white">{user.rewardsUnlocked || 0}</span>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-4 border border-white/10">
                <div className="flex items-center justify-between">
                  <span>Reports submitted</span>
                  <span className="font-semibold text-white">{userReports.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
