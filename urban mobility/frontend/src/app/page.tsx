'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { fetchPotholes, fetchFloodZones, optimizeRoute } from '../lib/api';
import { PotholeItem, FloodZoneItem, RouteResponseData, ModeType } from '../types';
import { Navigation, ShieldCheck, Leaf, Zap, AlertTriangle, Layers, ArrowRight, Gauge, Activity } from 'lucide-react';

const MapComponent = dynamic(() => import('../components/MapComponent'), { ssr: false });

export default function SmartRoutePlannerPage() {
  const [potholes, setPotholes] = useState<PotholeItem[]>([]);
  const [floodZones, setFloodZones] = useState<FloodZoneItem[]>([]);
  const [routeData, setRouteData] = useState<RouteResponseData | null>(null);
  
  const [origin, setOrigin] = useState({ lat: 12.9716, lon: 77.5946, name: 'MG Road Metro Station' });
  const [dest, setDest] = useState({ lat: 12.9304, lon: 77.6784, name: 'Bellandur Tech Park' });
  const [mode, setMode] = useState<ModeType>('smoothest');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadInitialData() {
      const pData = await fetchPotholes();
      const fData = await fetchFloodZones();
      setPotholes(pData);
      setFloodZones(fData);
      
      // Auto compute initial route
      handleComputeRoute('smoothest');
    }
    loadInitialData();
  }, []);

  const handleComputeRoute = async (selectedMode: ModeType) => {
    setMode(selectedMode);
    setLoading(true);
    const res = await optimizeRoute(origin.lat, origin.lon, dest.lat, dest.lon, selectedMode);
    setRouteData(res);
    setLoading(false);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Top Banner Control Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 glass-panel p-5 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Smart Multi-Criteria Route Optimization
          </h2>
          <p className="text-xs text-gray-400">
            Dynamically weighting travel time, pothole health score, road-level flood risk, and $CO_2$ footprint.
          </p>
        </div>

        {/* Route Selector Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleComputeRoute('fastest')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              mode === 'fastest'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            <Zap className="h-3.5 w-3.5 text-amber-400" />
            Fastest Route
          </button>

          <button
            onClick={() => handleComputeRoute('smoothest')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              mode === 'smoothest'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400/30'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Smoothest (Pothole Safe)
          </button>

          <button
            onClick={() => handleComputeRoute('eco')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              mode === 'eco'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            <Leaf className="h-3.5 w-3.5 text-cyan-400" />
            Eco Carbon-Low
          </button>

          <button
            onClick={() => handleComputeRoute('emergency')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              mode === 'emergency'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 ring-2 ring-rose-400/30 animate-pulse'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            <Activity className="h-3.5 w-3.5 text-rose-300" />
            Emergency Green Wave
          </button>
        </div>
      </div>

      {/* Main Content Layout: Map + Route Analytics Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-[500px]">
        {/* Leaflet GIS Map Container */}
        <div className="lg:col-span-2 h-full min-h-[450px]">
          <MapComponent potholes={potholes} floodZones={floodZones} routeData={routeData} />
        </div>

        {/* Route Details & Metrics Panel */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
              <h3 className="font-bold text-sm text-gray-200 uppercase tracking-wider flex items-center gap-2">
                <Navigation className="h-4 w-4 text-indigo-400" />
                Active Route Profile
              </h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                Mode: {mode.toUpperCase()}
              </span>
            </div>

            {/* Quick Metrics Grid */}
            {routeData && (
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-gray-800">
                  <p className="text-[10px] text-gray-400 uppercase font-mono">Total Distance</p>
                  <p className="text-lg font-bold text-white">{routeData.total_distance_km} km</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-gray-800">
                  <p className="text-[10px] text-gray-400 uppercase font-mono">Est. Duration</p>
                  <p className="text-lg font-bold text-indigo-300">{routeData.total_duration_minutes} min</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-gray-800">
                  <p className="text-[10px] text-gray-400 uppercase font-mono">Road Health Score</p>
                  <p className={`text-lg font-bold ${routeData.avg_road_health_score >= 85 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {routeData.avg_road_health_score}/100
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-gray-800">
                  <p className="text-[10px] text-gray-400 uppercase font-mono">Carbon CO2</p>
                  <p className="text-lg font-bold text-cyan-300">{routeData.total_carbon_co2_kg} kg</p>
                </div>
              </div>
            )}

            {/* Segment Timeline */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-mono">
                Segment Road Quality Breakdown
              </p>
              {routeData?.segments.map((seg, idx) => (
                <div key={idx} className="p-3 rounded-xl glass-card flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-white">{seg.road_name}</p>
                    <p className="text-[10px] text-gray-400">{seg.length_km} km • {seg.duration_minutes} min</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      Health {seg.health_score}
                    </span>
                    <p className="text-[9px] text-gray-500 mt-0.5">Flood: {seg.flood_risk_level}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-900/40 text-xs text-indigo-300 flex items-center gap-2">
            <Gauge className="h-4 w-4 text-indigo-400 shrink-0" />
            <span>AI Dynamic Rerouting enabled: auto-bypasses severe flood zones & potholes in real time.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
