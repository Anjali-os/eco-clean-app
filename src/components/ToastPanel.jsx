import React from 'react';
import { X } from 'lucide-react';
import { useToast } from '../context/ToastContext.jsx';

const toastStyles = {
  success: 'bg-emerald-500 text-white',
  error: 'bg-rose-500 text-white',
  info: 'bg-slate-900 text-white'
};

export default function ToastPanel() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed right-4 top-4 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`w-80 rounded-2xl border border-white/10 shadow-2xl ${toastStyles[toast.type] || toastStyles.info}`}
        >
          <div className="p-4 flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">{toast.title}</div>
              <p className="text-sm text-slate-100/90 mt-1">{toast.message}</p>
            </div>
            <button onClick={() => removeToast(toast.id)} className="p-1 rounded-full hover:bg-white/10">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
