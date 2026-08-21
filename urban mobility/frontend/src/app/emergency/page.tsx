'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { dispatchEmergency } from '../../lib/api';
import { EmergencyDispatchData } from '../../types';
import { ShieldCheck, Radio, AlertOctagon, BellRing, Navigation, CheckCircle2, Clock } from 'lucide-react';

const MapComponent = dynamic(() => import('../../components/MapComponent'), { ssr: false });

export default function EmergencyCorridorPage() {
  const [vehicleId, setVehicleId] = useState('AMB-KA01-108');
  const [vehicleType, setVehicleType] = useState('ambulance');
  const [dispatchData, setDispatchData] = useState<EmergencyDispatchData | null>(null);
  const [isCorridorActive, setIsCorridorActive] = useState(false);
  
  // Simulated vehicle live coordinates
  const [currentCoords, setCurrentCoords] = useState({ lat: 12.9600, lon: 77.5950 });

  const handleActivateCorridor = async () => {
    const data = await dispatchEmergency(vehicleId, 12.9600, 77.5950, 12.9850, 77.6380);
    setDispatchData(data);
    setIsCorridorActive(true);
    setCurrentCoords({ lat: 12.9600, lon: 77.5950 });
  };

  const handleDeactivateCorridor = () => {
    setIsCorridorActive(false);
    setDispatchData(null);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-5 rounded-2xl flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-rose-400" />
            Emergency Green Corridor AI System
          </h2>
          <p className="text-xs text-gray-400">
            Real-time traffic signal green wave preemption & 300m citizen proximity alert broadcaster.
          </p>
        </div>

        {isCorridorActive && (
          <div className="px-4 py-2 rounded-xl bg-rose-600/20 border border-rose-500/40 text-rose-300 font-mono text-xs font-bold flex items-center gap-2 animate-pulse shadow-neon-rose">
            <Radio className="h-4 w-4 text-rose-400" />
            GREEN WAVE CORRIDOR ACTIVE
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Dispatch Controls & Signal List */}
        <div className="glass-panel p-5 rounded-2xl space-y-5">
          <div className="border-b border-gray-800 pb-3">
            <h3 className="font-bold text-sm text-gray-200 uppercase tracking-wider flex items-center gap-2">
              <Navigation className="h-4 w-4 text-rose-400" />
              Emergency Vehicle Dispatch Control
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-gray-400 mb-1 font-mono">Vehicle Call-Sign Identifier</label>
              <input
                type="text"
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-gray-700 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-gray-400 mb-1 font-mono">Emergency Unit Type</label>
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-gray-700 text-white font-mono"
              >
                <option value="ambulance">🚑 Advanced Life Support Ambulance</option>
                <option value="fire_truck">🚒 Heavy Rescue Fire Engine</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-400 mb-1 font-mono">Target Hospital Destination</label>
              <input
                type="text"
                disabled
                value="Victoria Trauma & Multi-Specialty Hospital"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-gray-800 text-gray-400"
              />
            </div>
          </div>

          {!isCorridorActive ? (
            <button
              onClick={handleActivateCorridor}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 flex items-center justify-center gap-2 transition-all"
            >
              <Radio className="h-4 w-4" />
              ACTIVATE EMERGENCY GREEN CORRIDOR
            </button>
          ) : (
            <button
              onClick={handleDeactivateCorridor}
              className="w-full py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold text-xs border border-gray-700 flex items-center justify-center gap-2"
            >
              Deactivate Emergency Mode
            </button>
          )}

          {/* Citizen Broadcast Alert Box */}
          {dispatchData && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <BellRing className="h-4 w-4 text-amber-400 animate-bounce" />
                Broadcasted Citizen Proximity Warning
              </div>
              <p className="text-[11px] text-gray-300 font-mono leading-relaxed">
                "{dispatchData.citizen_alert_message}"
              </p>
            </div>
          )}

          {/* Traffic Signal Recommendation Engine */}
          {dispatchData && (
            <div className="space-y-3 pt-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-mono">
                Traffic Signal Green Wave Recommendations
              </p>
              {dispatchData.active_green_wave_signals.map((sig, idx) => (
                <div key={idx} className="p-3 rounded-xl glass-card border border-emerald-500/30 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-white">{sig.location_name}</p>
                    <p className="text-[10px] text-gray-400 font-mono">{sig.signal_code} • {sig.distance_meters}m ahead</p>
                  </div>
                  <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
                    HOLD GREEN ({sig.hold_duration_sec}s)
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Leaflet Map Corridor Simulation View */}
        <div className="lg:col-span-2 min-h-[500px]">
          <MapComponent
            emergencyActive={isCorridorActive}
            emergencyCoords={currentCoords}
          />
        </div>
      </div>
    </div>
  );
}
