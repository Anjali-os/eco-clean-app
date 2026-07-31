import React from 'react';
import { Award, Sparkles, X, Download, Share2, CheckCircle2 } from 'lucide-react';

export default function GreenHeroCertificate({ isOpen, onClose, userName = "Rahul Verma", userPoints = 420, badge = "🌿 Green Hero" }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-xl w-full glass-panel rounded-3xl p-6 relative border-2 border-emerald-500/40 shadow-2xl space-y-6">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800/60"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Card Content */}
        <div id="certificate-print-area" className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border border-emerald-500/30 rounded-2xl p-8 text-center space-y-6 relative overflow-hidden">
          
          {/* Decorative Corner Accents */}
          <div className="absolute top-2 left-2 text-emerald-500/30 font-mono text-[10px]">ECO-CERT-2026</div>
          <div className="absolute top-2 right-2 text-emerald-500/30 font-mono text-[10px]">MUNICIPAL AI APPROVED</div>
          
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/20">
            <Award className="w-10 h-10 animate-pulse" />
          </div>

          <div>
            <div className="text-xs uppercase font-mono tracking-widest text-emerald-400 mb-1">OFFICIAL CITIZEN COMMENDATION</div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Green Hero Certificate</h2>
            <p className="text-xs text-slate-400 font-mono mt-1">EcoClean AI Sanitation Network</p>
          </div>

          <div className="py-2 border-y border-white/10 my-4 space-y-2">
            <p className="text-sm text-slate-300">This certificate is proudly awarded to</p>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
              {userName}
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              In recognition of outstanding civic responsibility, active reporting of hazardous urban waste, and contributions to a cleaner environment.
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 text-left">
            <div className="bg-slate-900/90 border border-emerald-500/30 p-3 rounded-xl">
              <div className="text-[10px] font-mono text-slate-400">CITIZEN RANK</div>
              <div className="text-sm font-bold text-emerald-400">{badge}</div>
            </div>
            <div className="bg-slate-900/90 border border-emerald-500/30 p-3 rounded-xl">
              <div className="text-[10px] font-mono text-slate-400">TOTAL ECO POINTS</div>
              <div className="text-sm font-bold text-cyan-400">{userPoints} PTS</div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-4 border-t border-white/5">
            <div>VERIFIED BY: GEMINI AI VISION</div>
            <div>STAMP: 🌿 VERIFIED SANITATION</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 border border-white/10"
          >
            <Download className="w-4 h-4" />
            <span>Download / Print</span>
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Done</span>
          </button>
        </div>

      </div>
    </div>
  );
}
