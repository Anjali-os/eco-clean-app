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
    } catch (e) {}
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
          <span>Firebase & Gemini API Configuration</span>
        </div>

        <p className="text-xs text-slate-400">
          The app works out of the box with the local persistent store. You can optionally paste your live Firebase Firestore & Gemini API credentials below.
        </p>

        <div className="space-y-3 pt-2">
          
          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1 flex items-center gap-1">
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              <span>Firebase API Key</span>
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full glass-input rounded-xl px-3 py-2 text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1 flex items-center gap-1">
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              <span>Firebase Project ID</span>
            </label>
            <input
              type="text"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              placeholder="ecoclean-prod-123"
              className="w-full glass-input rounded-xl px-3 py-2 text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1 flex items-center gap-1">
              <Key className="w-3.5 h-3.5 text-cyan-400" />
              <span>Google Gemini API Key (Vision AI)</span>
            </label>
            <input
              type="password"
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              placeholder="AIzaSy... (For Gemini 1.5 Flash Vision)"
              className="w-full glass-input rounded-xl px-3 py-2 text-xs font-mono"
            />
          </div>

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
