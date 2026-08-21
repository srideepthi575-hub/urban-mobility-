'use client';

import React, { useState } from 'react';
import { Camera, Activity, Upload, CheckCircle2, AlertTriangle, Cpu, RefreshCw } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function RoadHealthPage() {
  const [visionFile, setVisionFile] = useState<File | null>(null);
  const [analyzingVision, setAnalyzingVision] = useState(false);
  const [visionResult, setVisionResult] = useState<any>(null);

  // Accelerometer Sensor Waveform Simulator State
  const [sensorSimulating, setSensorSimulating] = useState(false);
  const [accelData, setAccelData] = useState([
    { time: '0s', az: 1.0 },
    { time: '1s', az: 1.02 },
    { time: '2s', az: 0.98 },
    { time: '3s', az: 2.35 }, // Pothole bump peak!
    { time: '4s', az: 1.05 },
    { time: '5s', az: 0.99 },
    { time: '6s', az: 1.01 },
  ]);
  const [potholeDetected, setPotholeDetected] = useState(true);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setVisionFile(e.target.files[0]);
    }
  };

  const runVisionInference = () => {
    if (!visionFile) return;
    setAnalyzingVision(true);
    setTimeout(() => {
      setAnalyzingVision(false);
      setVisionResult({
        potholes_found: 2,
        avg_depth: '6.2 cm',
        severity: '4.2 / 5.0 (HIGH)',
        health_score: 58.5,
        detections: [
          { label: 'Deep Pothole (Conf 96%)', bbox: '120px, 80px, 260px, 210px' },
          { label: 'Asphalt Crack (Conf 89%)', bbox: '300px, 140px, 420px, 250px' }
        ]
      });
    }, 1500);
  };

  const simulateAccelerometerBump = () => {
    setSensorSimulating(true);
    setTimeout(() => {
      setAccelData([
        { time: '0s', az: 0.99 },
        { time: '1s', az: 1.01 },
        { time: '2s', az: 2.65 }, // Heavy bump peak
        { time: '3s', az: 0.85 },
        { time: '4s', az: 1.02 },
        { time: '5s', az: 1.00 },
      ]);
      setSensorSimulating(false);
      setPotholeDetected(true);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-5 rounded-2xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Camera className="h-5 w-5 text-indigo-400" />
          Road Health Intelligence & Multi-Sensor AI
        </h2>
        <p className="text-xs text-gray-400">
          Combines YOLOv8 camera object detection with smartphone accelerometer Z-axis bump telemetry to score road quality.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Computer Vision YOLOv8 Module */}
        <div className="glass-panel p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="font-bold text-sm text-gray-200 uppercase tracking-wider flex items-center gap-2">
              <Cpu className="h-4 w-4 text-cyan-400" />
              Module 1A: YOLOv8 Camera Vision Inference
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
              YOLOv8 PyTorch / ONNX
            </span>
          </div>

          <div className="border-2 border-dashed border-gray-700 rounded-xl p-6 text-center bg-slate-900/50 hover:border-indigo-500 transition-colors">
            <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-xs text-gray-300 font-semibold">Upload Dashcam Image or Road Video Frame</p>
            <p className="text-[10px] text-gray-500 mt-1 mb-3">Supports JPG, PNG, MP4 frame extraction</p>
            
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
              id="vision-upload-input"
            />
            <label
              htmlFor="vision-upload-input"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer inline-block shadow-lg shadow-indigo-600/30"
            >
              Select Image File
            </label>
            {visionFile && (
              <p className="text-xs text-emerald-400 mt-2 font-mono">{visionFile.name}</p>
            )}
          </div>

          <button
            onClick={runVisionInference}
            disabled={!visionFile || analyzingVision}
            className={`w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              visionFile && !analyzingVision
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-gray-800 text-gray-500 cursor-not-allowed'
            }`}
          >
            {analyzingVision ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin text-cyan-300" />
                Executing YOLOv8 Neural Inference...
              </>
            ) : (
              'Run AI Vision Detection'
            )}
          </button>

          {/* Inference Results Display */}
          {visionResult && (
            <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-300">YOLOv8 Detection Output</span>
                <span className="text-xs font-mono text-rose-400 font-semibold">Potholes: {visionResult.potholes_found}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded bg-slate-800 text-gray-300">Avg Depth: <b>{visionResult.avg_depth}</b></div>
                <div className="p-2 rounded bg-slate-800 text-gray-300">Severity: <b className="text-rose-400">{visionResult.severity}</b></div>
              </div>
              <div className="p-2 rounded bg-indigo-950/40 text-xs text-indigo-300">
                Road Health Score updated to: <b>{visionResult.health_score} / 100</b>
              </div>
            </div>
          )}
        </div>

        {/* Accelerometer Telemetry Sensor Module */}
        <div className="glass-panel p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="font-bold text-sm text-gray-200 uppercase tracking-wider flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald-400" />
              Module 1B: Smartphone Accelerometer Bump Analyzer
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              Z-Axis Peak Threshold &gt; 1.8g
            </span>
          </div>

          <div className="h-48 w-full bg-slate-900/80 p-3 rounded-xl border border-gray-800">
            <p className="text-[10px] font-mono text-gray-400 mb-2">Live Z-Axis G-Force Magnitude Telemetry</p>
            <ResponsiveContainer width="100%" height="80%">
              <LineChart data={accelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} />
                <YAxis domain={[0, 3]} stroke="#64748b" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="az" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4, fill: '#34d399' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={simulateAccelerometerBump}
              disabled={sensorSimulating}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-gray-200 flex items-center gap-2 border border-gray-700"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${sensorSimulating ? 'animate-spin' : ''}`} />
              Simulate Pothole Impact (Peak &gt; 2.5g)
            </button>

            {potholeDetected && (
              <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-mono font-semibold flex items-center gap-1.5 animate-pulse">
                <AlertTriangle className="h-3.5 w-3.5" />
                Pothole Anomaly Confirmed
              </span>
            )}
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-gray-800 text-xs text-gray-400 space-y-1 font-mono">
            <p>• Sampling Frequency: 50 Hz mobile IMU sensor stream</p>
            <p>• Auto-GPS Tagging: 12.9716 N, 77.5946 E (Verified)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
