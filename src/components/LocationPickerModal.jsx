import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import { MapPin, Check, X, Navigation } from 'lucide-react';
import L from 'leaflet';

// Custom Map Marker Icon
const pinIcon = L.divIcon({
  className: 'custom-map-pin',
  html: `<div class="w-8 h-8 rounded-full bg-emerald-500 border-2 border-white shadow-lg flex items-center justify-center text-slate-950 font-bold text-xs animate-bounce">📍</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

function MapEventsHandler({ onPositionChange }) {
  useMapEvents({
    click(e) {
      onPositionChange({ lat: e.latlng.lat, lng: e.latlng.lng });
    }
  });
  return null;
}

function RecenterMap({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView([position.lat, position.lng], 16);
    }
  }, [position, map]);
  return null;
}

export default function LocationPickerModal({ initialLocation, isOpen, onClose, onConfirm }) {
  const [position, setPosition] = useState(initialLocation || { lat: 28.6139, lng: 77.2090 });
  const [landmark, setLandmark] = useState('Near Central Market');
  const [address, setAddress] = useState('Connaught Place Sector 1, New Delhi');

  useEffect(() => {
    if (initialLocation) {
      setPosition(initialLocation);
    }
  }, [initialLocation]);

  if (!isOpen) return null;

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          });
          setAddress(`GPS Location (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`);
        },
        () => {
          alert('Could not fetch GPS location. Defaulting to city center.');
        }
      );
    }
  };

  const handleConfirm = () => {
    onConfirm({
      ...position,
      address,
      landmark
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-2xl w-full glass-panel rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <MapPin className="w-5 h-5" />
            <span>Confirm Garbage Location</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Map Body */}
        <div className="relative h-72 w-full">
          <MapContainer
            center={[position.lat, position.lng]}
            zoom={15}
            scrollWheelZoom={true}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[position.lat, position.lng]} icon={pinIcon} />
            <MapEventsHandler onPositionChange={setPosition} />
            <RecenterMap position={position} />
          </MapContainer>

          {/* Current GPS Button */}
          <button
            onClick={handleGetCurrentLocation}
            className="absolute bottom-3 right-3 z-[400] bg-slate-900/90 text-emerald-400 px-3 py-2 rounded-xl text-xs font-mono border border-emerald-500/30 flex items-center gap-2 hover:bg-slate-800 shadow-lg"
          >
            <Navigation className="w-4 h-4 animate-pulse" />
            <span>Use My GPS</span>
          </button>
        </div>

        {/* Address Inputs */}
        <div className="p-4 space-y-3 bg-slate-900/80">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Street Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full glass-input rounded-xl px-3 py-2 text-sm"
              placeholder="e.g. Block 4, Main Street"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Nearby Landmark / Notes</label>
            <input
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              className="w-full glass-input rounded-xl px-3 py-2 text-sm"
              placeholder="e.g. Opposite Metro Gate 2"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 flex justify-end gap-3 bg-slate-950">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-white/10 text-slate-300 text-sm font-medium hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-sm font-semibold flex items-center gap-2 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
          >
            <Check className="w-4 h-4" />
            <span>Confirm Pin Location</span>
          </button>
        </div>

      </div>
    </div>
  );
}
