'use client';

import React from 'react';
import { Navigation, AlertTriangle, ShieldCheck, Activity, Radio, Cpu } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-16 border-b border-gray-800 bg-surface/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-primary-500 to-cyan-400 p-0.5 shadow-neon-cyan flex items-center justify-center">
          <div className="h-full w-full bg-background rounded-[10px] flex items-center justify-center">
            <Cpu className="h-5 w-5 text-cyan-400 animate-pulse" />
          </div>
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-wide text-white flex items-center gap-2">
            SmartRoad <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">AI</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">v1.0 Prod</span>
          </h1>
          <p className="text-xs text-gray-400 font-mono">Bengaluru Urban Mobility & Emergency Grid</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Live Network Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          AI Grid Telemetry Active
        </div>

        {/* Emergency Signal Alert Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono">
          <Radio className="h-3.5 w-3.5 animate-pulse text-amber-400" />
          Green Corridor Wave Ready
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-800">
          <div className="h-8 w-8 rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-xs font-bold text-indigo-300">
            SE
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-white">Smart City Control</p>
            <p className="text-[10px] text-gray-400">Chief Engineer</p>
          </div>
        </div>
      </div>
    </header>
  );
}
