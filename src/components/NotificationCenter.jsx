import React from 'react';
import { Bell, X, Sparkles, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

export default function NotificationCenter({ isOpen, onClose, notifications, onClear }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-slate-950 border-l border-white/10 h-full p-6 space-y-4 shadow-2xl flex flex-col animate-slideLeft">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
            <Bell className="w-5 h-5" />
            <span>Real-time Alerts & Notifications</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {notifications.length === 0 ? (
            <div className="text-center py-12 text-slate-500 space-y-2">
              <Info className="w-8 h-8 mx-auto opacity-50" />
              <div className="text-sm font-semibold">No New Notifications</div>
              <p className="text-xs">System alerts for Citizen status updates, Collector assignments, and Admin hazards will appear here.</p>
            </div>
          ) : (
            notifications.map((item, idx) => (
              <div key={idx} className="bg-slate-900/90 border border-white/10 p-3.5 rounded-xl space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-400 font-mono">{item.type}</span>
                  <span className="text-[10px] text-slate-500">{item.time}</span>
                </div>
                <p className="text-xs text-slate-200">{item.message}</p>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {notifications.length > 0 && (
          <div className="pt-2 border-t border-white/10">
            <button
              onClick={onClear}
              className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs font-mono"
            >
              Clear All Notifications
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
