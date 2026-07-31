import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import { Camera, Upload, Sparkles, MapPin, Award, CheckCircle2, AlertTriangle, Clock, RefreshCw, Trophy, FileText, ChevronRight, Layers, ArrowRight } from 'lucide-react';
import L from 'leaflet';
import confetti from 'canvas-confetti';
import { analyzeGarbageImage, checkForDuplicates } from '../services/aiService';
import LocationPickerModal from './LocationPickerModal';
import GreenHeroCertificate from './GreenHeroCertificate';

// Preset sample photos for fast demo testing
const SAMPLE_GARBAGE_PRESETS = [
  {
    name: 'Plastic Heap',
    type: 'Plastic',
    url: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'E-Waste Dumping',
    type: 'E-waste',
    url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Organic Food Waste',
    type: 'Organic',
    url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Glass & Bottles',
    type: 'Glass',
    url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80'
  }
];

const createReportPin = (priority, status) => {
  const label = status === 'Completed' ? '✅' : (priority === 'Critical' ? '🚨' : priority === 'High' ? '⚠️' : '🟢');
  const color = status === 'Completed' ? '#38bdf8' : priority === 'Critical' ? '#ef4444' : priority === 'High' ? '#f59e0b' : '#22c55e';
  return L.divIcon({
    className: 'custom-report-pin',
    html: `<div class="w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white text-base" style="background-color: ${color}">${label}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32]
  });
};

const currentLocationPin = L.divIcon({
  className: 'custom-current-pin',
  html: `<div class="w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-slate-950 text-sm font-bold" style="background-color: #22c55e">📍</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(e) {
      onLocationSelect({ lat: e.latlng.lat, lng: e.latlng.lng });
    }
  });
  return null;
}

function RecenterOnLocation({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView([position.lat, position.lng], 14);
    }
  }, [position, map]);
  return null;
}

export default function CitizenPortal({ complaints, liveComplaints, userPoints, leaderboard, onAddComplaint, onMergeDuplicate }) {
  const [activeTab, setActiveTab] = useState('report'); // 'report' | 'my-complaints' | 'rewards'
  const [selectedImage, setSelectedImage] = useState(SAMPLE_GARBAGE_PRESETS[0].url);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  // Location state
  const [location, setLocation] = useState({
    lat: 28.6139,
    lng: 77.2090,
    address: 'Block A, Inner Circle, Connaught Place',
    landmark: 'Near Metro Gate 3'
  });
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  // Duplicate modal state
  const [duplicateWarning, setDuplicateWarning] = useState(null);

  // Certificate Modal State
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

  // Form states
  const [userNote, setUserNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const fileInputRef = useRef(null);

  // Handle Image Upload / Select Preset
  const handleImageSelect = (url) => {
    setSelectedImage(url);
    setAiResult(null);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result);
      setAiResult(null);
    };
    reader.readAsDataURL(file);

    // Clear the input so the same file can be re-selected if needed
    e.target.value = '';
  };

  // Run AI Analysis
  const handleRunAiAnalysis = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeGarbageImage(selectedImage);
      setAiResult(result);

      // Check for proximity duplicates
      const dup = checkForDuplicates(location, complaints);
      if (dup) {
        setDuplicateWarning(dup);
      }
    } catch (err) {
      console.error("AI Analysis error:", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Submit Complaint
  const handleSubmitComplaint = () => {
    if (!aiResult) return;

    onAddComplaint({
      image: selectedImage,
      location,
      wasteType: aiResult.wasteType,
      wasteSize: aiResult.wasteSize,
      priority: aiResult.priority,
      aiSuggestions: aiResult.suggestions,
      userNote
    });

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) { }

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setActiveTab('my-complaints');
      setAiResult(null);
    }, 2000);
  };

  // Merge Duplicate Action
  const handleMerge = () => {
    if (duplicateWarning) {
      onMergeDuplicate(duplicateWarning.existingId);
      setDuplicateWarning(null);
      alert("Your report has been merged with existing nearby garbage ticket! Awarded +25 bonus eco points.");
      setActiveTab('my-complaints');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* Sub Header & Navigation */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-panel p-4 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <span>Citizen Portal</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">Report garbage, detect hazards, earn points & badges</p>
        </div>

        {/* Citizen Internal Navigation Pills */}
        <div className="flex items-center bg-slate-900/80 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveTab('report')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeTab === 'report' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
          >
            📸 Report Garbage
          </button>
          <button
            onClick={() => setActiveTab('my-complaints')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all relative ${activeTab === 'my-complaints' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
          >
            📋 My Complaints ({complaints.length})
          </button>
          <button
            onClick={() => setActiveTab('rewards')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeTab === 'rewards' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
          >
            🏆 Rewards ({userPoints} PTS)
          </button>
        </div>
      </div>

      {/* TAB 1: REPORT GARBAGE & AI SCANNER */}
      {activeTab === 'report' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Left Column: Camera / Photo Capture */}
          <div className="lg:col-span-6 space-y-4">
            <div className="glass-panel p-5 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Step 1: Capture / Upload Image</span>
                <label className="cursor-pointer text-xs font-mono text-slate-400 hover:text-emerald-400 flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Custom Photo</span>
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>

              {/* Camera Image Display Container with Scanner HUD */}
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950 border border-white/10 group">
                <img
                  src={selectedImage}
                  alt="Garbage sample"
                  className="w-full h-full object-cover"
                />

                {/* Laser Scanning Animation Overlay */}
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-xs flex items-center justify-center">
                    <div className="laser-line" />
                    <div className="bg-slate-950/80 px-4 py-2 rounded-xl border border-emerald-500/50 flex items-center gap-2 text-emerald-400 font-mono text-xs shadow-lg animate-pulse">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Gemini AI Vision Analyzing Waste Features...</span>
                    </div>
                  </div>
                )}

                {/* Bounding Box HUD when AI Analyzed */}
                {aiResult && !isAnalyzing && (
                  <div className="absolute inset-4 border-2 border-dashed border-emerald-400/80 rounded-lg pointer-events-none p-2 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="bg-emerald-500 text-slate-950 text-[10px] font-bold font-mono px-2 py-0.5 rounded shadow">
                        DETECTED: {aiResult.wasteType} ({Math.round(aiResult.confidence * 100)}%)
                      </span>
                      <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded shadow text-white ${aiResult.priority === 'Critical' ? 'bg-rose-600' :
                          aiResult.priority === 'High' ? 'bg-amber-600' : 'bg-blue-600'
                        }`}>
                        PRIORITY: {aiResult.priority}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Sample Photo Presets Selector */}
              <div>
                <span className="text-[11px] font-mono text-slate-400 block mb-2">Or select sample waste image:</span>
                <div className="grid grid-cols-4 gap-2">
                  {SAMPLE_GARBAGE_PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleImageSelect(preset.url)}
                      className={`relative rounded-xl overflow-hidden border-2 transition-all aspect-square ${selectedImage === preset.url ? 'border-emerald-500 scale-95 shadow-md shadow-emerald-500/30' : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                    >
                      <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                      <span className="absolute bottom-0 inset-x-0 bg-slate-950/80 text-[9px] font-mono text-white text-center py-0.5 truncate px-1">
                        {preset.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Report Map Preview */}
              <div className="glass-panel p-4 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Step 2: Confirm Location</span>
                    <p className="text-[11px] text-slate-300 mt-1">Tap the map or use GPS to set the garbage report pin.</p>
                  </div>
                  <button
                    onClick={() => setIsMapModalOpen(true)}
                    className="text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-800 text-emerald-400 border border-emerald-500/30 hover:bg-slate-700"
                  >
                    Select Pin
                  </button>
                </div>
                <div className="h-44 rounded-xl overflow-hidden border border-white/10">
                  <MapContainer
                    center={[location.lat, location.lng]}
                    zoom={13}
                    scrollWheelZoom={false}
                    style={{ height: '100%', width: '100%' }}
                  >
                    <TileLayer
                      attribution='&copy; OpenStreetMap'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={[location.lat, location.lng]} icon={currentLocationPin} />
                    {liveComplaints?.slice(0, 20).map((item) => (
                      <Marker
                        key={item.id}
                        position={[item.location.lat, item.location.lng]}
                        icon={createReportPin(item.priority, item.status)}
                      >
                        <Popup>
                          <div className="text-xs text-slate-300">
                            <div className="font-bold text-white">{item.id}</div>
                            <div>{item.wasteType} • {item.priority}</div>
                            <div className="text-[10px] text-slate-400">{item.location.address}</div>
                          </div>
                        </Popup>
                      </Marker>
                    ))}
                  </MapContainer>
                </div>
              </div>

              {/* Trigger AI Button */}
              <button
                onClick={handleRunAiAnalysis}
                disabled={isAnalyzing}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
              >
                <Sparkles className="w-5 h-5 text-black" />
                <span>{isAnalyzing ? 'Analyzing Image...' : 'Run Gemini AI Analysis'}</span>
              </button>

            </div>
          </div>

          {/* Right Column: AI Results & Location Confirmation */}
          <div className="lg:col-span-6 space-y-4">

            {/* AI Results Cards */}
            {aiResult ? (
              <div className="glass-panel-glow p-5 rounded-2xl space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>AI Detection Complete</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">{aiResult.source}</span>
                </div>

                {/* AI Metrics Grid */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-900/90 p-3 rounded-xl border border-white/10">
                    <div className="text-[10px] font-mono text-slate-400">WASTE TYPE</div>
                    <div className="text-sm font-bold text-emerald-400 mt-0.5">{aiResult.wasteType}</div>
                  </div>

                  <div className="bg-slate-900/90 p-3 rounded-xl border border-white/10">
                    <div className="text-[10px] font-mono text-slate-400">ESTIMATED SIZE</div>
                    <div className="text-sm font-bold text-cyan-400 mt-0.5">{aiResult.wasteSize} Heap</div>
                  </div>

                  <div className="bg-slate-900/90 p-3 rounded-xl border border-white/10">
                    <div className="text-[10px] font-mono text-slate-400">PRIORITY RATING</div>
                    <div className={`text-sm font-bold mt-0.5 ${aiResult.priority === 'Critical' ? 'text-rose-400' :
                        aiResult.priority === 'High' ? 'text-amber-400' : 'text-emerald-400'
                      }`}>
                      {aiResult.priority}
                    </div>
                  </div>
                </div>

                {/* AI Suggestions Box */}
                <div className="bg-emerald-950/40 border border-emerald-500/30 p-3.5 rounded-xl space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold">
                    <Sparkles className="w-4 h-4" />
                    <span>AI Collector Recommendation:</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{aiResult.suggestions}</p>
                </div>

                {/* Location Box */}
                <div className="bg-slate-900/80 border border-white/10 p-3.5 rounded-xl flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono text-slate-400 block">CONFIRMED GARBAGE LOCATION</span>
                    <span className="text-xs font-semibold text-slate-200 block truncate max-w-xs">📍 {location.address}</span>
                  </div>
                  <button
                    onClick={() => setIsMapModalOpen(true)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-emerald-400 border border-emerald-500/30 hover:bg-slate-700 font-mono"
                  >
                    Change Pin
                  </button>
                </div>

                {/* Optional Note Input */}
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Additional Citizen Notes (Optional)</label>
                  <input
                    type="text"
                    value={userNote}
                    onChange={(e) => setUserNote(e.target.value)}
                    placeholder="e.g. Garbage overflowing into road near street light"
                    className="w-full glass-input rounded-xl px-3 py-2 text-xs"
                  />
                </div>

                {/* Submit Action */}
                <button
                  onClick={handleSubmitComplaint}
                  disabled={isSubmitted}
                  className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/25"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{isSubmitted ? 'Ticket Generated! Redirecting...' : 'Submit Complaint & Earn +50 PTS'}</span>
                </button>

              </div>
            ) : (
              <div className="glass-panel p-8 rounded-2xl text-center space-y-3 min-h-[350px] flex flex-col items-center justify-center text-slate-400">
                <Sparkles className="w-12 h-12 text-emerald-400/40 animate-pulse" />
                <h3 className="text-lg font-bold text-white">Ready for Garbage Analysis</h3>
                <p className="text-xs max-w-xs">
                  Upload or select a garbage photo on the left and click "Run Gemini AI Analysis" to extract waste type, size, and priority.
                </p>
              </div>
            )}

          </div>

        </div>
      )}

      {/* TAB 2: MY COMPLAINTS TRACKER */}
      {activeTab === 'my-complaints' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Live Complaint Status Timeline</h3>
            <span className="text-xs font-mono text-slate-400">Total: {complaints.length} Tickets</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {complaints.map((item) => (
              <div key={item.id} className="glass-panel p-5 rounded-2xl space-y-4 border border-white/10 hover:border-emerald-500/40 transition-all">

                {/* Header info */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <span className="text-xs font-mono text-emerald-400 font-bold">{item.id}</span>
                    <span className="text-[10px] text-slate-400 font-mono block">
                      {new Date(item.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold font-mono ${item.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                      item.status === 'In Progress' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' :
                        item.status === 'Assigned' ? 'bg-sky-500/20 text-sky-400 border border-sky-500/40' :
                          'bg-slate-800 text-slate-300 border border-white/10'
                    }`}>
                    ● {item.status}
                  </span>
                </div>

                {/* Image & Details */}
                <div className="flex gap-4">
                  <img src={item.image} alt="Waste" className="w-24 h-24 rounded-xl object-cover border border-white/10" />
                  <div className="space-y-1.5 text-xs flex-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-slate-800 text-emerald-300 px-2 py-0.5 rounded font-mono font-semibold">{item.wasteType}</span>
                      <span className="bg-slate-800 text-cyan-300 px-2 py-0.5 rounded font-mono">{item.wasteSize}</span>
                    </div>
                    <p className="text-slate-300 font-medium line-clamp-1">📍 {item.location.address}</p>
                    <p className="text-slate-400 text-[11px]">
                      Collector: <span className="text-slate-200 font-semibold">{item.assignedCollectorName || 'Auto-assigning...'}</span>
                    </p>
                    {item.duplicateCount > 1 && (
                      <span className="inline-block bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded text-[10px] font-mono">
                        ⚠️ Merged with {item.duplicateCount - 1} duplicate report
                      </span>
                    )}
                  </div>
                </div>

                {/* If Completed - Show After Photo Proof */}
                {item.status === 'Completed' && item.afterImage && (
                  <div className="bg-emerald-950/30 border border-emerald-500/30 p-3 rounded-xl space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
                      <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Cleanup Verified Photo</span>
                      <span>100% CLEANED</span>
                    </div>
                    <img src={item.afterImage} alt="After Cleanup" className="w-full h-32 object-cover rounded-lg border border-emerald-500/30" />
                  </div>
                )}

              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: REWARDS & LEADERBOARD */}
      {activeTab === 'rewards' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Points & Certificate Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-panel-glow p-6 rounded-2xl text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/20">
                <Award className="w-8 h-8 animate-pulse" />
              </div>
              <div>
                <h3 className="text-3xl font-extrabold text-white">{userPoints} PTS</h3>
                <p className="text-xs text-emerald-400 font-mono mt-1">Badge: 🌿 Green Hero</p>
              </div>
              <p className="text-xs text-slate-300">
                Earn 50 points for every verified garbage report. Top reporting citizens unlock city commendation certificates!
              </p>

              <button
                onClick={() => setIsCertModalOpen(true)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 hover:brightness-110 shadow-lg"
              >
                <FileText className="w-4 h-4" />
                <span>View & Print Green Hero Certificate</span>
              </button>
            </div>
          </div>

          {/* Leaderboard Table */}
          <div className="lg:col-span-7 glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>City Green Heroes Leaderboard</span>
              </h3>
              <span className="text-xs font-mono text-slate-400">Monthly Ranking</span>
            </div>

            <div className="space-y-2">
              {leaderboard.map((user) => (
                <div
                  key={user.rank}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all ${user.name.includes('(You)') ? 'bg-emerald-950/40 border-emerald-500/40' : 'bg-slate-900/60 border-white/5'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs font-mono ${user.rank === 1 ? 'bg-amber-400 text-slate-950' :
                        user.rank === 2 ? 'bg-slate-300 text-slate-950' :
                          user.rank === 3 ? 'bg-amber-700 text-white' : 'bg-slate-800 text-slate-400'
                      }`}>
                      #{user.rank}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-white">{user.name}</div>
                      <div className="text-[10px] text-emerald-400 font-mono">{user.badge}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-bold text-white font-mono">{user.points} PTS</div>
                    <div className="text-[10px] text-slate-400">{user.reports} Reports</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Location Picker Modal */}
      <LocationPickerModal
        isOpen={isMapModalOpen}
        onClose={() => setIsMapModalOpen(false)}
        initialLocation={location}
        onConfirm={setLocation}
      />

      {/* Certificate Modal */}
      <GreenHeroCertificate
        isOpen={isCertModalOpen}
        onClose={() => setIsCertModalOpen(false)}
        userPoints={userPoints}
      />

      {/* Duplicate Alert Modal */}
      {duplicateWarning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="max-w-md w-full glass-panel border border-amber-500/40 p-6 rounded-2xl space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-lg">
              <AlertTriangle className="w-6 h-6 animate-bounce" />
              <span>AI Duplicate Detection Alert</span>
            </div>
            <p className="text-xs text-slate-300">
              An active garbage ticket (<span className="font-mono text-emerald-400">{duplicateWarning.existingId}</span>) was found <span className="font-bold">{duplicateWarning.distanceMeters}m</span> away from your selected pin location.
            </p>
            <div className="bg-slate-900 p-3 rounded-xl border border-white/10 text-xs text-slate-300 space-y-1">
              <div>Type: <span className="font-bold text-white">{duplicateWarning.originalComplaint.wasteType}</span></div>
              <div>Address: {duplicateWarning.originalComplaint.location.address}</div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={handleMerge}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400"
              >
                Merge with Existing Ticket (+25 PTS)
              </button>
              <button
                onClick={() => setDuplicateWarning(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs hover:bg-slate-700"
              >
                Keep Separate
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
