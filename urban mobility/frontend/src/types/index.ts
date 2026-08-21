export type ModeType = 'fastest' | 'smoothest' | 'eco' | 'emergency';

export interface Waypoint {
  lat: number;
  lon: number;
  name?: string;
}

export interface RouteSegment {
  road_name: string;
  length_km: number;
  duration_minutes: number;
  health_score: number;
  flood_risk_level: string;
  carbon_kg: number;
}

export interface RouteResponseData {
  mode: ModeType;
  total_distance_km: number;
  total_duration_minutes: number;
  avg_road_health_score: number;
  max_flood_risk: string;
  total_carbon_co2_kg: number;
  waypoints: Waypoint[];
  segments: RouteSegment[];
}

export interface PotholeItem {
  id: number;
  latitude: number;
  longitude: number;
  depth_cm: number;
  area_sqm: number;
  confidence: number;
  severity_index: number;
  image_url?: string;
  detection_source: string;
  status: string;
  created_at: string;
}

export interface FloodZoneItem {
  id: number;
  zone_name: string;
  center_lat: number;
  center_lon: number;
  radius_meters: number;
  water_level_cm: number;
  rainfall_mm_hr: number;
  risk_category: 'low' | 'moderate' | 'high' | 'critical';
}

export interface EmergencySignal {
  signal_code: string;
  location_name: string;
  distance_meters: number;
  action_recommended: string;
  hold_duration_sec: number;
}

export interface EmergencyDispatchData {
  dispatch_id: number;
  vehicle_identifier: string;
  current_location: { lat: number; lon: number };
  eta_seconds: number;
  active_green_wave_signals: EmergencySignal[];
  citizen_alert_broadcasted: boolean;
  citizen_alert_message: string;
  corridor_status: string;
}

export interface GovernanceSummaryData {
  total_potholes_detected: number;
  critical_flood_zones: number;
  active_emergency_corridors: number;
  avg_city_road_health: number;
  resolved_issues_today: number;
  carbon_saved_kg: number;
}

export interface GovernanceIssueItem {
  id: number;
  issue_type: string;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  severity: string;
  status: string;
  assigned_department: string;
  reported_at: string;
}
