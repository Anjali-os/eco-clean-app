import React from 'react';
import { User, Truck, ShieldCheck, Camera, MapPin, Award, ArrowRight, Sparkles } from 'lucide-react';

export default function RoleSelector({ onSelectRole }) {
  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center space-y-8">
        
        {/* Splash Banner */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>AI-Powered Municipal Sanitation Engine</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Clean Cities. <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Powered by AI.</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            Upload garbage photos, auto-detect waste hazards with Gemini AI, auto-assign nearest collectors, and earn Green Hero rewards!
          </p>
        </div>

        {/* Role Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          
          {/* Citizen Role */}
          <div 
            onClick={() => onSelectRole('citizen')}
            className="group glass-panel hover:glass-panel-glow p-6 rounded-2xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
              <User className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-between">
              <span>Citizen</span>
              <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 text-emerald-400 transition-opacity" />
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              Snap garbage photos, get instant AI classification, pin exact location, and track status timeline while earning reward points.
            </p>
            <ul className="space-y-2 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2"><Camera className="w-3.5 h-3.5 text-emerald-400" /> AI Waste & Priority Scanner</li>
              <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-emerald-400" /> GPS & Map Pinning</li>
              <li className="flex items-center gap-2"><Award className="w-3.5 h-3.5 text-emerald-400" /> Earn Rewards & Badges</li>
            </ul>
          </div>

          {/* Collector Role */}
          <div 
            onClick={() => onSelectRole('collector')}
            className="group glass-panel hover:border-amber-500/40 p-6 rounded-2xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-amber-500/10"
          >
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-between">
              <span>Collector</span>
              <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 text-amber-400 transition-opacity" />
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              Receive smart assigned pickups, navigate with live route maps, upload cleanup verification photos, and complete tasks.
            </p>
            <ul className="space-y-2 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-amber-400" /> Live Route Navigation</li>
              <li className="flex items-center gap-2"><Camera className="w-3.5 h-3.5 text-amber-400" /> Proof of Cleanup Upload</li>
              <li className="flex items-center gap-2"><Truck className="w-3.5 h-3.5 text-amber-400" /> Task Status Lifecycle</li>
            </ul>
          </div>

          {/* Admin Role */}
          <div 
            onClick={() => onSelectRole('admin')}
            className="group glass-panel hover:border-sky-500/40 p-6 rounded-2xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-sky-500/10"
          >
            <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-4 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-between">
              <span>Admin</span>
              <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" />
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              Command center with live complaint map, AI auto-assignment engine, hotspot analytics, and fleet management.
            </p>
            <ul className="space-y-2 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5 text-sky-400" /> AI Auto-Assign Fleet</li>
              <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-sky-400" /> Garbage Hotspots Map</li>
              <li className="flex items-center gap-2"><Sparkles className="w-3.5 h-3.5 text-sky-400" /> Analytics & Reports</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
