'use client';

import React, { useEffect, useState } from 'react';
import { fetchGovernanceSummary, fetchGovernanceIssues, fetchOpenRouterAdvisory } from '../../lib/api';
import { GovernanceSummaryData, GovernanceIssueItem } from '../../types';
import { LayoutDashboard, AlertTriangle, CloudRain, CheckCircle2, ShieldAlert, BarChart3, ArrowUpRight, Cpu, Sparkles, RefreshCw } from 'lucide-react';

export default function GovernanceDashboardPage() {
  const [summary, setSummary] = useState<GovernanceSummaryData | null>(null);
  const [issues, setIssues] = useState<GovernanceIssueItem[]>([]);
  const [filter, setFilter] = useState<string>('ALL');
  
  // OpenRouter AI Advisor State
  const [aiAdvisory, setAiAdvisory] = useState<string>('');
  const [aiModelName, setAiModelName] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState<boolean>(false);

  useEffect(() => {
    async function loadGovernance() {
      const sum = await fetchGovernanceSummary();
      const iss = await fetchGovernanceIssues();
      setSummary(sum);
      setIssues(iss);
      
      // Load OpenRouter AI Advisory
      loadOpenRouterInsight();
    }
    loadGovernance();
  }, []);

  const loadOpenRouterInsight = async () => {
    setLoadingAi(true);
    const res = await fetchOpenRouterAdvisory(4, 6.2, 'HIGH');
    setAiAdvisory(res.advisory);
    setAiModelName(res.model || 'meta-llama/llama-3.3-70b-instruct');
    setLoadingAi(false);
  };

  const handleStatusChange = (id: number, newStatus: string) => {
    setIssues(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
  };

  const filteredIssues = issues.filter(i => filter === 'ALL' || i.status === filter);

  return (
    <div className="space-y-6">
      <div className="glass-panel p-5 rounded-2xl flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <LayoutDashboard className="h-5 w-5 text-indigo-400" />
            Municipal Governance Infrastructure Network
          </h2>
          <p className="text-xs text-gray-400">
            Real-time urban road asset health monitoring, flood risk mitigation, and automated maintenance dispatching.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-1.5">
            <BarChart3 className="h-3.5 w-3.5" />
            Export Audit Report (PDF)
          </button>
        </div>
      </div>

      {/* OpenRouter AI Mobility Executive Advisor Panel */}
      <div className="glass-panel p-5 rounded-2xl border-indigo-500/40 relative overflow-hidden bg-gradient-to-r from-slate-900/90 via-indigo-950/40 to-slate-900/90">
        <div className="flex items-center justify-between border-b border-indigo-900/50 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
              <Sparkles className="h-4 w-4 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                OpenRouter AI Infrastructure Executive Advisory
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {aiModelName || 'OpenRouter LLM API'}
                </span>
              </h3>
            </div>
          </div>

          <button
            onClick={loadOpenRouterInsight}
            disabled={loadingAi}
            className="px-3 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 text-xs font-mono flex items-center gap-1.5 border border-indigo-500/30 transition-all"
          >
            <RefreshCw className={`h-3 w-3 ${loadingAi ? 'animate-spin' : ''}`} />
            Re-query OpenRouter Model
          </button>
        </div>

        {loadingAi ? (
          <p className="text-xs font-mono text-indigo-300 animate-pulse py-2">
            Querying OpenRouter API (sk-or-v1-...) using Meta-Llama 70B model...
          </p>
        ) : (
          <p className="text-xs text-gray-200 font-mono leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-indigo-900/30">
            {aiAdvisory}
          </p>
        )}
      </div>

      {/* Analytics KPI Stat Cards */}
      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div className="p-4 rounded-2xl glass-card">
            <p className="text-[10px] uppercase font-mono text-gray-400 mb-1">Total Potholes</p>
            <p className="text-2xl font-extrabold text-white">{summary.total_potholes_detected}</p>
            <p className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1 font-mono">
              <ArrowUpRight className="h-3 w-3" /> 84% Verified AI
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-card">
            <p className="text-[10px] uppercase font-mono text-gray-400 mb-1">Critical Flood Risk</p>
            <p className="text-2xl font-extrabold text-rose-400">{summary.critical_flood_zones}</p>
            <p className="text-[10px] text-gray-400 mt-1 font-mono">IMD Sensor Linked</p>
          </div>

          <div className="p-4 rounded-2xl glass-card">
            <p className="text-[10px] uppercase font-mono text-gray-400 mb-1">Active Corridors</p>
            <p className="text-2xl font-extrabold text-amber-400">{summary.active_emergency_corridors}</p>
            <p className="text-[10px] text-gray-400 mt-1 font-mono">Avg Time Saved: 8.5m</p>
          </div>

          <div className="p-4 rounded-2xl glass-card">
            <p className="text-[10px] uppercase font-mono text-gray-400 mb-1">Avg Road Health</p>
            <p className="text-2xl font-extrabold text-emerald-400">{summary.avg_city_road_health}/100</p>
            <p className="text-[10px] text-emerald-400 mt-1 font-mono">Grade B+ (Good)</p>
          </div>

          <div className="p-4 rounded-2xl glass-card">
            <p className="text-[10px] uppercase font-mono text-gray-400 mb-1">Resolved Today</p>
            <p className="text-2xl font-extrabold text-indigo-300">{summary.resolved_issues_today}</p>
            <p className="text-[10px] text-gray-400 mt-1 font-mono">PWD Dispatched</p>
          </div>

          <div className="p-4 rounded-2xl glass-card">
            <p className="text-[10px] uppercase font-mono text-gray-400 mb-1">CO2 Footprint Cut</p>
            <p className="text-2xl font-extrabold text-cyan-300">{summary.carbon_saved_kg} kg</p>
            <p className="text-[10px] text-cyan-400 mt-1 font-mono">Green Routing</p>
          </div>
        </div>
      )}

      {/* Infrastructure Maintenance Issues Table */}
      <div className="glass-panel p-5 rounded-2xl space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-800 pb-4">
          <div>
            <h3 className="font-bold text-base text-white">Action Item & Repairs Task Registry</h3>
            <p className="text-xs text-gray-400">Prioritized maintenance tasks derived from citizen telemetry & ML model risks.</p>
          </div>

          <div className="flex items-center gap-2">
            {['ALL', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED'].map((st) => (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                  filter === st ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-slate-900/80 text-gray-400 uppercase font-mono border-b border-gray-800">
              <tr>
                <th className="p-3">Issue ID</th>
                <th className="p-3">Type & Details</th>
                <th className="p-3">Location Coordinates</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Department</th>
                <th className="p-3">Status Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredIssues.map((issue) => (
                <tr key={issue.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="p-3 font-mono font-bold text-indigo-400">#{issue.id}</td>
                  <td className="p-3">
                    <p className="font-semibold text-white">{issue.title}</p>
                    <p className="text-[10px] text-gray-400 line-clamp-1">{issue.description}</p>
                  </td>
                  <td className="p-3 font-mono text-[11px] text-gray-400">
                    {issue.latitude.toFixed(4)}°N, {issue.longitude.toFixed(4)}°E
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      issue.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                      issue.severity === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                      'bg-indigo-500/20 text-indigo-300'
                    }`}>
                      {issue.severity}
                    </span>
                  </td>
                  <td className="p-3 text-gray-300 font-mono">{issue.assigned_department}</td>
                  <td className="p-3">
                    <select
                      value={issue.status}
                      onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                      className="px-2 py-1 rounded bg-slate-900 border border-gray-700 text-xs font-mono text-white focus:outline-none"
                    >
                      <option value="ASSIGNED">ASSIGNED</option>
                      <option value="IN_PROGRESS">IN_PROGRESS</option>
                      <option value="RESOLVED">RESOLVED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
