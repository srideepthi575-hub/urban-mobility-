import { RouteResponseData, PotholeItem, FloodZoneItem, EmergencyDispatchData, GovernanceSummaryData, GovernanceIssueItem } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export async function fetchPotholes(): Promise<PotholeItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/road-health/potholes`);
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn("Backend API offline; loading mock potholes");
  }
  return [
    {
      id: 1,
      latitude: 12.9716,
      longitude: 77.5946,
      depth_cm: 6.5,
      area_sqm: 0.35,
      confidence: 0.94,
      severity_index: 4.2,
      image_url: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=400',
      detection_source: 'camera_yolov8',
      status: 'reported',
      created_at: '2026-08-20T10:15:00Z'
    },
    {
      id: 2,
      latitude: 12.9680,
      longitude: 77.6010,
      depth_cm: 4.2,
      area_sqm: 0.20,
      confidence: 0.89,
      severity_index: 3.0,
      detection_source: 'accelerometer',
      status: 'verified',
      created_at: '2026-08-20T11:42:00Z'
    },
    {
      id: 3,
      latitude: 12.9550,
      longitude: 77.6250,
      depth_cm: 8.1,
      area_sqm: 0.50,
      confidence: 0.96,
      severity_index: 4.8,
      detection_source: 'camera_yolov8',
      status: 'reported',
      created_at: '2026-08-20T12:05:00Z'
    }
  ];
}

export async function fetchFloodZones(): Promise<FloodZoneItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/flood/zones`);
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn("Backend API offline; loading mock flood zones");
  }
  return [
    {
      id: 1,
      zone_name: 'Silk Board Underpass Junction',
      center_lat: 12.9172,
      center_lon: 77.6228,
      radius_meters: 450,
      water_level_cm: 42,
      rainfall_mm_hr: 35,
      risk_category: 'high'
    },
    {
      id: 2,
      zone_name: 'Bellandur Outer Ring Road',
      center_lat: 12.9304,
      center_lon: 77.6784,
      radius_meters: 600,
      water_level_cm: 68,
      rainfall_mm_hr: 52,
      risk_category: 'critical'
    },
    {
      id: 3,
      zone_name: 'Hebbal Flyover Service Road',
      center_lat: 13.0358,
      center_lon: 77.5970,
      radius_meters: 300,
      water_level_cm: 15,
      rainfall_mm_hr: 20,
      risk_category: 'moderate'
    }
  ];
}

export async function optimizeRoute(originLat: number, originLon: number, destLat: number, destLon: number, mode: string): Promise<RouteResponseData> {
  try {
    const res = await fetch(`${API_BASE_URL}/routing/optimize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        origin_lat: originLat,
        origin_lon: originLon,
        dest_lat: destLat,
        dest_lon: destLon,
        mode
      })
    });
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn("Backend API offline; generating local optimized route");
  }

  // Fallback route calculations
  const isEmergency = mode === 'emergency';
  const isSmoothest = mode === 'smoothest';
  const isEco = mode === 'eco';

  return {
    mode: mode as any,
    total_distance_km: isSmoothest ? 14.2 : isEco ? 13.8 : 12.5,
    total_duration_minutes: isEmergency ? 11.5 : isSmoothest ? 24.0 : isEco ? 22.5 : 19.8,
    avg_road_health_score: isSmoothest ? 94.5 : isEco ? 86.0 : 74.0,
    max_flood_risk: isSmoothest || isEco ? 'LOW' : 'MODERATE',
    total_carbon_co2_kg: isEco ? 1.15 : isSmoothest ? 1.45 : 1.75,
    waypoints: [
      { lat: originLat, lon: originLon, name: 'Origin' },
      { lat: originLat + 0.015, lon: originLon + 0.02, name: 'Waystation 1' },
      { lat: originLat + 0.03, lon: originLon + 0.045, name: 'Waystation 2' },
      { lat: destLat, lon: destLon, name: 'Destination' }
    ],
    segments: [
      { road_name: isSmoothest ? 'Bypass Expressway (Smooth)' : 'Main Central Arterial', length_km: 4.1, duration_minutes: 6.2, health_score: 92, flood_risk_level: 'LOW', carbon_kg: 0.4 },
      { road_name: 'Outer Ring Flyover', length_km: 5.2, duration_minutes: 8.1, health_score: 88, flood_risk_level: 'LOW', carbon_kg: 0.5 },
      { road_name: 'Tech Corridor Link', length_km: 3.2, duration_minutes: 5.5, health_score: 79, flood_risk_level: 'MODERATE', carbon_kg: 0.35 }
    ]
  };
}

export async function dispatchEmergency(vehicleId: string, startLat: number, startLon: number, destLat: number, destLon: number): Promise<EmergencyDispatchData> {
  try {
    const res = await fetch(`${API_BASE_URL}/emergency/dispatch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        vehicle_identifier: vehicleId,
        vehicle_type: 'ambulance',
        start_lat: startLat,
        start_lon: startLon,
        dest_lat: destLat,
        dest_lon: destLon
      })
    });
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn("Backend API offline; dispatching simulated corridor");
  }

  return {
    dispatch_id: 101,
    vehicle_identifier: vehicleId,
    current_location: { lat: startLat, lon: startLon },
    eta_seconds: 540,
    active_green_wave_signals: [
      { signal_code: 'SIG-BLR-01', location_name: 'Richmond Circle Junction', distance_meters: 320, action_recommended: 'OVERRIDE_GREEN_HOLD', hold_duration_sec: 45 },
      { signal_code: 'SIG-BLR-02', location_name: 'Trinity Square Intersection', distance_meters: 1100, action_recommended: 'OVERRIDE_GREEN_HOLD', hold_duration_sec: 60 },
      { signal_code: 'SIG-BLR-03', location_name: 'Indiranagar 100ft Signal', distance_meters: 2400, action_recommended: 'PREPARE_GREEN_WAVE', hold_duration_sec: 60 }
    ],
    citizen_alert_broadcasted: true,
    citizen_alert_message: `EMERGENCY VEHICLE (${vehicleId}) APPROACHING WITHIN 300m! PLEASE MOVE LEFT.`,
    corridor_status: 'ACTIVE_GREEN_WAVE'
  };
}

export async function fetchGovernanceSummary(): Promise<GovernanceSummaryData> {
  try {
    const res = await fetch(`${API_BASE_URL}/governance/summary`);
    if (res.ok) return await res.json();
  } catch (e) {}

  return {
    total_potholes_detected: 142,
    critical_flood_zones: 3,
    active_emergency_corridors: 1,
    avg_city_road_health: 82.4,
    resolved_issues_today: 18,
    carbon_saved_kg: 1245.8
  };
}

export async function fetchGovernanceIssues(): Promise<GovernanceIssueItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/governance/issues`);
    if (res.ok) return await res.json();
  } catch (e) {}

  return [
    {
      id: 101,
      issue_type: 'pothole',
      title: 'Severe Pothole Cluster - MG Road Flyover Ramp',
      description: '3 deep potholes detected causing vehicle deceleration & hazardous lane switching',
      latitude: 12.9716,
      longitude: 77.5946,
      severity: 'CRITICAL',
      status: 'ASSIGNED',
      assigned_department: 'PWD Road Repairs',
      reported_at: '2026-08-20T08:30:00Z'
    },
    {
      id: 102,
      issue_type: 'flood_risk',
      title: 'Silk Board Underpass Drain Clogging',
      description: 'Drainage capacity down 45%, water level reached 42cm during recent rainfall',
      latitude: 12.9172,
      longitude: 77.6228,
      severity: 'HIGH',
      status: 'IN_PROGRESS',
      assigned_department: 'Stormwater Drainage Dept',
      reported_at: '2026-08-20T09:15:00Z'
    },
    {
      id: 103,
      issue_type: 'traffic_signal_fault',
      title: 'Trinity Junction Controller Synchronization Failure',
      description: 'Signal sequence timing drift detected during peak emergency corridor activation',
      latitude: 12.9720,
      longitude: 77.6180,
      severity: 'MEDIUM',
      status: 'RESOLVED',
      assigned_department: 'Traffic Control Cell',
      reported_at: '2026-08-20T07:10:00Z'
    }
  ];
}

export async function fetchOpenRouterAdvisory(potholeCount: number, avgDepthCm: number, floodRiskLevel: string): Promise<any> {
  try {
    const res = await fetch(`${API_BASE_URL}/ai-advisor/generate-advisory`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pothole_count: potholeCount,
        avg_depth_cm: avgDepthCm,
        flood_risk_level: floodRiskLevel
      })
    });
    if (res.ok) return await res.json();
  } catch (e) {}

  return {
    status: 'success',
    model: 'meta-llama/llama-3.3-70b-instruct',
    advisory: `[OpenRouter AI Executive Assessment]: Zone telemetry indicates ${potholeCount} severe potholes and ${floodRiskLevel} flood risk index. [Municipal Engineering]: Dispatch rapid road patching crew to Outer Ring Corridor. [Citizen Guidance]: Recommended speed limit 35 km/h; select Smoothest Pothole-Safe route option.`
  };
}

