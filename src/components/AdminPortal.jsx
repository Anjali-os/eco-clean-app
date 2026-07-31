import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { ShieldCheck, Sparkles, AlertTriangle, CheckCircle2, Clock, Users, Download, MapPin, RefreshCw, BarChart2, Filter } from 'lucide-react';
import L from 'leaflet';

const createCustomPin = (colorEmoji, bgHex) => L.divIcon({
  className: 'admin-custom-pin',
  html: `<div class="w-8 h-8 rounded-full border-2 border-white shadow-xl flex items-center justify-center text-white text-xs font-bold" style="background-color: ${bgHex}">${colorEmoji}</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

const pinIcons = {
  Critical: createCustomPin('🚨', '#e11d48'),
  High: createCustomPin('⚠️', '#f97316'),
  Medium: createCustomPin('🟡', '#eab308'),
  Low: createCustomPin('🟢', '#22c55e'),
  Completed: createCustomPin('✅', '#3b82f6')
};

export default function AdminPortal({ complaints, collectors, onAssignCollector, onAutoAssignAll }) {
  const [filterPriority, setFilterPriority] = useState('ALL');
  const [isAssigning, setIsAssigning] = useState(false);

  // Compute Metrics
  const totalComplaints = complaints.length;
  const completedCount = complaints.filter(c => c.status === 'Completed').length;
  const pendingCount = complaints.filter(c => c.status === 'Pending').length;
  const criticalCount = complaints.filter(c => c.priority === 'Critical' && c.status !== 'Completed').length;
  const completionRate = totalComplaints > 0 ? Math.round((completedCount / totalComplaints) * 100) : 100;

  // Filter complaints
  const filteredComplaints = filterPriority === 'ALL'
    ? complaints
    : complaints.filter(c => c.priority === filterPriority || c.status === filterPriority);

  const handleAutoAssign = () => {
    setIsAssigning(true);
    setTimeout(() => {
      const assignedCount = onAutoAssignAll();
      setIsAssigning(false);
      alert(`AI Smart Assignment Engine successfully routed ${assignedCount} pending complaints to nearest active collectors!`);
    }, 1200);
  };

  // Export CSV Report
  const handleExportCsv = () => {
    const headers = ["ID", "WasteType", "WasteSize", "Priority", "Status", "Address", "Collector", "Timestamp"];
    const rows = complaints.map(c => [
      c.id,
      c.wasteType,
      c.wasteSize,
      c.priority,
      c.status,
      `"${c.location.address.replace(/"/g, '""')}"`,
      c.assignedCollectorName || "Unassigned",
      c.timestamp
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ecoclean_complaints_report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Admin Header */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>Municipal Sanitation Command Center</span>
            </h2>
            <p className="text-xs text-slate-400 font-mono">Live fleet monitoring, AI auto-routing & hotspot analytics</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAutoAssign}
            disabled={isAssigning || pendingCount === 0}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:brightness-110 text-slate-950 text-xs font-bold flex items-center gap-2 shadow-lg shadow-sky-500/20 disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 text-black ${isAssigning ? 'animate-spin' : ''}`} />
            <span>{isAssigning ? 'Routing Fleet...' : `AI Auto-Assign All Pending (${pendingCount})`}</span>
          </button>

          <button
            onClick={handleExportCsv}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-semibold flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="glass-panel p-4 rounded-2xl border-l-4 border-l-sky-500">
          <div className="text-[10px] font-mono text-slate-400">TOTAL REPORTS</div>
          <div className="text-2xl font-bold text-white mt-1">{totalComplaints}</div>
          <div className="text-[10px] text-sky-400 font-mono mt-1">Today's Complaints</div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border-l-4 border-l-emerald-500">
          <div className="text-[10px] font-mono text-slate-400">COMPLETED</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{completedCount}</div>
          <div className="text-[10px] text-emerald-400 font-mono mt-1">{completionRate}% Resolution Rate</div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border-l-4 border-l-amber-500">
          <div className="text-[10px] font-mono text-slate-400">PENDING QUEUE</div>
          <div className="text-2xl font-bold text-amber-400 mt-1">{pendingCount}</div>
          <div className="text-[10px] text-amber-400 font-mono mt-1">Awaiting Pickup</div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border-l-4 border-l-rose-500">
          <div className="text-[10px] font-mono text-slate-400">CRITICAL HAZARDS</div>
          <div className="text-2xl font-bold text-rose-400 mt-1">{criticalCount}</div>
          <div className="text-[10px] text-rose-400 font-mono mt-1">Urgent Hazmat Action</div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border-l-4 border-l-indigo-500 col-span-2 lg:col-span-1">
          <div className="text-[10px] font-mono text-slate-400">AVG RESPONSE TIME</div>
          <div className="text-2xl font-bold text-indigo-400 mt-1">1.8 Hrs</div>
          <div className="text-[10px] text-indigo-400 font-mono mt-1">⚡ 42% Faster via AI</div>
        </div>
      </div>

      {/* Main Grid: Interactive Map & Live Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Map Command View */}
        <div className="lg:col-span-7 glass-panel p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-sky-400" />
              <span>Live Garbage Map & Collector Fleet Pins</span>
            </h3>

            {/* Map Filters */}
            <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-white/10 text-xs font-mono">
              {['ALL', 'Critical', 'High', 'Completed'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilterPriority(f)}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    filterPriority === f ? 'bg-sky-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[420px] w-full rounded-xl overflow-hidden relative border border-white/10">
            <MapContainer
              center={[28.6139, 77.2090]}
              zoom={13}
              scrollWheelZoom={true}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; OpenStreetMap'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {filteredComplaints.map(item => {
                const icon = item.status === 'Completed' ? pinIcons.Completed : (pinIcons[item.priority] || pinIcons.Low);
                return (
                  <Marker
                    key={item.id}
                    position={[item.location.lat, item.location.lng]}
                    icon={icon}
                  >
                    <Popup>
                      <div className="p-1 space-y-1">
                        <div className="font-bold text-xs text-emerald-400">{item.id} • {item.wasteType} Waste</div>
                        <div className="text-[11px] text-slate-300">📍 {item.location.address}</div>
                        <div className="text-[10px] text-slate-400">Status: <span className="font-bold text-white">{item.status}</span></div>
                        <div className="text-[10px] text-slate-400">Collector: {item.assignedCollectorName || 'Unassigned'}</div>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          </div>
        </div>

        {/* Right: Collector Fleet & Complaint Management List */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Active Collector Fleet Status */}
          <div className="glass-panel p-5 rounded-2xl space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-400" />
                <span>Collector Fleet Status</span>
              </span>
              <span className="text-xs font-mono text-slate-400">{collectors.length} Units</span>
            </h3>

            <div className="space-y-2">
              {collectors.map(col => (
                <div key={col.id} className="bg-slate-900/80 p-3 rounded-xl border border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-white">{col.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">📍 {col.currentLocation.area}</div>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      col.status === 'Available' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      ● {col.status}
                    </span>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">{col.completedTasks} Cleanups</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hotspot Analysis Summary */}
          <div className="glass-panel p-5 rounded-2xl space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-emerald-400" />
              <span>Garbage Hotspots & Clean Areas</span>
            </h3>

            <div className="space-y-2 text-xs">
              <div className="bg-emerald-950/30 border border-emerald-500/30 p-2.5 rounded-xl flex justify-between items-center">
                <span className="text-slate-300">🌟 Top Clean Area:</span>
                <span className="font-bold text-emerald-400">Chanakyapuri Green Belt (98% Clean)</span>
              </div>
              <div className="bg-rose-950/30 border border-rose-500/30 p-2.5 rounded-xl flex justify-between items-center">
                <span className="text-slate-300">⚠️ Garbage Hotspot:</span>
                <span className="font-bold text-rose-400">Connaught Place Outer Circle</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
