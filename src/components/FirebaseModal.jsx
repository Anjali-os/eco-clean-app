import React, { useState, useEffect } from 'react';
import { Settings, X, Check, Database, Key, Sparkles } from 'lucide-react';
import { initFirebase } from '../firebase';

export default function FirebaseModal({ isOpen, onClose }) {
  const [apiKey, setApiKey] = useState('');
  const [projectId, setProjectId] = useState('');
  const [geminiKey, setGeminiKey] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    try {
      const savedFb = localStorage.getItem('ecoclean_firebase_config');
      if (savedFb) {
        const parsed = JSON.parse(savedFb);
        setApiKey(parsed.apiKey || '');
        setProjectId(parsed.projectId || '');
      }
      const savedGemini = localStorage.getItem('ecoclean_gemini_key');
      if (savedGemini) {
        setGeminiKey(savedGemini);
      }
    } catch (e) { }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (apiKey && projectId) {
      const fbConfig = {
        apiKey,
        authDomain: `${projectId}.firebaseapp.com`,
        projectId,
        storageBucket: `${projectId}.appspot.com`
      };
      localStorage.setItem('ecoclean_firebase_config', JSON.stringify(fbConfig));
      initFirebase(fbConfig);
    }
    if (geminiKey) {
      localStorage.setItem('ecoclean_gemini_key', geminiKey);
    }
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-md w-full glass-panel p-6 rounded-2xl space-y-4 relative border border-white/10">

        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
          <Settings className="w-5 h-5" />
          <span>Offline demo setup</span>
        </div>

        <p className="text-xs text-slate-400">
          This build runs fully with local mock data and does not require any Firebase or API keys for deployment.
        </p>

        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/30 p-4 text-sm text-emerald-100">
          No secrets are stored in the project. You can deploy this app directly on Vercel as-is.
        </div>

        <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-2 hover:bg-emerald-400"
          >
            <Check className="w-4 h-4" />
            <span>{isSaved ? 'Saved!' : 'Save & Connect'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
