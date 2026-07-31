import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { Truck, Navigation, Phone, CheckCircle2, Upload, AlertCircle, Clock, ShieldCheck, MapPin, Camera, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import confetti from 'canvas-confetti';
import L from 'leaflet';

const collectorIcon = L.divIcon({
  className: 'custom-collector-pin',
  html: `<div class="w-9 h-9 rounded-full bg-amber-500 border-2 border-white shadow-xl flex items-center justify-center text-slate-950 text-base animate-pulse">🚚</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 36]
});

const garbageIcon = L.divIcon({
  className: 'custom-garbage-pin',
  html: `<div class="w-8 h-8 rounded-full bg-rose-500 border-2 border-white shadow-xl flex items-center justify-center text-white text-xs">🗑️</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

// Cleaned After-photo preset samples
const CLEANUP_PHOTO_SAMPLES = [
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80'
];

export default function CollectorPortal({ complaints, collectors, onUpdateStatus }) {
  const { user } = useAuth();
  const collector = collectors.find((entry) => entry.id === user?.id) || collectors[0] || {
    id: 'col-1',
    name: 'Marcus Vance',
    phone: '+1 (555) 234-8901',
    status: 'Available',
    currentLocation: { lat: 28.6139, lng: 77.2090, area: 'Connaught Place Sector 1' }
  };
  const collectorLocation = collector.currentLocation || { lat: 28.6139, lng: 77.2090, area: collector.area || 'Connaught Place Sector 1' };

  // Active assigned complaints for this collector or unassigned pending ones
  const assignedTasks = complaints.filter(
    c => (c.assignedCollectorId === collector.id || !c.assignedCollectorId) && c.status !== 'Completed'
  );

  const [selectedTask, setSelectedTask] = useState(assignedTasks[0] || null);
  const [afterImage, setAfterImage] = useState(CLEANUP_PHOTO_SAMPLES[0]);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAfterImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCompleteTask = (taskId) => {
    if (!afterImage) {
      alert('Please capture or upload an after-cleaning proof photo first!');
      return;
    }

    onUpdateStatus(taskId, 'Completed', afterImage);

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (e) { }

    alert('Task marked COMPLETED! Cleanup photo verified.');
    setSelectedTask(null);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* Collector Header */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">{collector.name}</h2>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-mono px-2 py-0.5 rounded-full font-bold">
                ON DUTY
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">Unit #TRK-8802 • Area: {collectorLocation.area}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-right font-mono text-xs">
          <div className="bg-slate-900/80 px-3 py-2 rounded-xl border border-white/10">
            <span className="text-slate-400 block text-[10px]">PENDING TASKS</span>
            <span className="text-amber-400 font-bold text-sm">{assignedTasks.length} Assigned</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Column: Assigned Tasks List */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-300 font-mono flex items-center justify-between">
            <span>MY ASSIGNED PICKUPS</span>
            <span className="text-emerald-400">{assignedTasks.length} Active</span>
          </h3>

          {assignedTasks.length === 0 ? (
            <div className="glass-panel p-8 rounded-2xl text-center space-y-2 text-slate-400">
              <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-400/60" />
              <div className="text-sm font-bold text-white">All Pickups Completed!</div>
              <p className="text-xs">No pending garbage complaints assigned to your unit currently.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {assignedTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className={`glass-panel p-4 rounded-2xl cursor-pointer border transition-all ${selectedTask?.id === task.id ? 'border-amber-500 shadow-lg shadow-amber-500/10 scale-[1.01]' : 'border-white/10 hover:border-amber-500/40'
                    }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-amber-400">{task.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${task.priority === 'Critical' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                        task.priority === 'High' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-400'
                      }`}>
                      {task.priority} Priority
                    </span>
                  </div>

                  <div className="flex gap-3 items-center">
                    <img src={task.image} alt="Waste" className="w-16 h-16 rounded-xl object-cover border border-white/10" />
                    <div className="text-xs space-y-1 flex-1">
                      <div className="font-bold text-white">{task.wasteType} Waste ({task.wasteSize})</div>
                      <div className="text-slate-400 line-clamp-1">📍 {task.location.address}</div>
                      <div className="text-[10px] text-slate-500 font-mono">Reported by: {task.reportedByName || task.reportedBy || 'Community reporter'}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Route Map & Cleanup Verification */}
        <div className="lg:col-span-7 space-y-4">
          {selectedTask ? (
            <div className="glass-panel p-5 rounded-2xl space-y-4">

              {/* Task Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    <span>Navigation & Cleanup Workflow</span>
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">Ticket: {selectedTask.id} • {selectedTask.location.address}</p>
                </div>
                <button
                  onClick={() => onUpdateStatus(selectedTask.id, 'In Progress')}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400"
                >
                  Start Job
                </button>
              </div>

              {/* Interactive Route Navigation Map */}
              <div className="h-60 w-full rounded-xl overflow-hidden relative border border-white/10">
                <MapContainer
                  center={[selectedTask.location.lat, selectedTask.location.lng]}
                  zoom={14}
                  scrollWheelZoom={false}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    attribution='&copy; OpenStreetMap'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {/* Collector Pin */}
                  <Marker
                    position={[collectorLocation.lat, collectorLocation.lng]}
                    icon={collectorIcon}
                  >
                    <Popup>My Truck Location ({collector.name})</Popup>
                  </Marker>

                  {/* Garbage Location Pin */}
                  <Marker
                    position={[selectedTask.location.lat, selectedTask.location.lng]}
                    icon={garbageIcon}
                  >
                    <Popup>{selectedTask.wasteType} Waste Site</Popup>
                  </Marker>

                  {/* Route Line */}
                  <Polyline
                    positions={[
                      [collectorLocation.lat, collectorLocation.lng],
                      [selectedTask.location.lat, selectedTask.location.lng]
                    ]}
                    color="#f59e0b"
                    dashArray="6, 8"
                    weight={4}
                  />
                </MapContainer>

                <div className="absolute top-2 right-2 z-[400] bg-slate-950/90 text-amber-400 px-3 py-1 rounded-lg text-xs font-mono border border-amber-500/30 flex items-center gap-1.5 shadow">
                  <Navigation className="w-3.5 h-3.5 animate-pulse" />
                  <span>Est Distance: ~1.2 km</span>
                </div>
              </div>

              {/* AI Equipment Advisory */}
              <div className="bg-amber-950/30 border border-amber-500/30 p-3 rounded-xl text-xs space-y-1">
                <span className="font-bold text-amber-400 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> AI Safety & Equipment Advisory:
                </span>
                <p className="text-slate-300">{selectedTask.aiSuggestions}</p>
              </div>

              {/* Upload After-Cleaning Photo Verification Section */}
              <div className="border-t border-white/10 pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400 font-bold uppercase">
                    Step 2: Upload After-Cleaning Verification Photo
                  </span>
                  <label className="cursor-pointer text-xs font-mono text-slate-400 hover:text-emerald-400 flex items-center gap-1">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Custom</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3 items-center">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 block">BEFORE (Garbage Photo):</span>
                    <img src={selectedTask.image} alt="Before" className="w-full h-28 object-cover rounded-xl border border-white/10" />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 block">AFTER (Clean Site Photo):</span>
                    {afterImage ? (
                      <img src={afterImage} alt="After Cleaned" className="w-full h-28 object-cover rounded-xl border-2 border-emerald-500" />
                    ) : (
                      <div className="w-full h-28 rounded-xl bg-slate-900 border border-dashed border-white/20 flex flex-col items-center justify-center text-slate-500 text-xs">
                        <Camera className="w-6 h-6 mb-1 text-slate-400" />
                        <span>Upload After Photo</span>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleCompleteTask(selectedTask.id)}
                  className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/25"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Verify Cleanup & Mark Task Complete</span>
                </button>
              </div>

            </div>
          ) : (
            <div className="glass-panel p-8 rounded-2xl text-center space-y-3 min-h-[350px] flex flex-col items-center justify-center text-slate-400">
              <Truck className="w-12 h-12 text-amber-400/40 animate-pulse" />
              <h3 className="text-lg font-bold text-white">Select a Pickup Task</h3>
              <p className="text-xs max-w-xs">
                Click on any assigned pickup ticket from the left panel to inspect route map and complete cleanup photo verification.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
