'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Navigation, Camera, AlertTriangle, ShieldCheck, LayoutDashboard, CloudRain } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Live Map & Route', icon: Navigation, desc: 'Multi-criteria Spatial Routing' },
  { href: '/road-health', label: 'Road Health AI', icon: Camera, desc: 'Vision & Sensor Potholes' },
  { href: '/emergency', label: 'Green Corridor AI', icon: ShieldCheck, desc: 'Ambulance Preemption' },
  { href: '/governance', label: 'Governance Grid', icon: LayoutDashboard, desc: 'City Infrastructure Analytics' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-gray-800 bg-surface/60 backdrop-blur-md flex flex-col justify-between p-4 shrink-0">
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider px-3 mb-3 font-mono">
            Core Modules
          </p>
          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-lg shadow-indigo-950/50'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50 border border-transparent'
                  }`}
                >
                  <Icon className={`h-5 w-5 mt-0.5 transition-colors ${isActive ? 'text-indigo-400' : 'text-gray-400 group-hover:text-white'}`} />
                  <div>
                    <p className="text-sm font-medium leading-none mb-1">{item.label}</p>
                    <p className="text-[10px] text-gray-500 line-clamp-1">{item.desc}</p>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Dynamic Risk Telemetry Box */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-b from-indigo-950/40 to-slate-900/60 border border-indigo-900/30">
          <div className="flex items-center gap-2 mb-2">
            <CloudRain className="h-4 w-4 text-cyan-400 animate-pulse" />
            <span className="text-xs font-semibold text-cyan-300">Live Monsoon Alert</span>
          </div>
          <p className="text-[11px] text-gray-300 mb-2">High precipitation expected in SE Corridor. 3 flood risk zones active.</p>
          <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-rose-500 h-full w-[68%]"></div>
          </div>
          <p className="text-[9px] text-gray-400 text-right mt-1 font-mono">Flood Risk Index: 68%</p>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-gray-900/80 border border-gray-800 text-center">
        <p className="text-[11px] font-mono text-gray-400">Urban Mobility Stack</p>
        <p className="text-[10px] text-gray-500">PostGIS • YOLOv8 • XGBoost</p>
      </div>
    </aside>
  );
}
