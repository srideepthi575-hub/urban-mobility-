from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional
from datetime import datetime

# Auth Schemas
class Token(BaseModel):
    access_token: str
    token_type: str
    role: str

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    role: Optional[str] = "citizen"

class UserOut(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    role: str
    class Config:
        from_attributes = True

# Pothole & Road Health Schemas
class PotholeDetectionCreate(BaseModel):
    latitude: float
    longitude: float
    depth_cm: Optional[float] = 5.0
    area_sqm: Optional[float] = 0.25
    confidence: Optional[float] = 0.92
    severity_index: Optional[float] = 3.5
    image_url: Optional[str] = None
    detection_source: Optional[str] = "camera_yolov8"

class PotholeDetectionOut(PotholeDetectionCreate):
    id: int
    status: str
    created_at: datetime
    class Config:
        from_attributes = True

class AccelerometerData(BaseModel):
    latitude: float
    longitude: float
    ax: float
    ay: float
    az: float
    speed_kmh: float

class RoadHealthScoreResponse(BaseModel):
    segment_id: Optional[int] = 1
    health_score: float
    pothole_density: float
    roughness_index_iri: float
    grade: str
    recommendation: str

# Flood Schemas
class FloodPredictRequest(BaseModel):
    latitude: float
    longitude: float
    rainfall_mm_hr: float
    drainage_efficiency: float = 0.7
    elevation_m: float = 850.0

class FloodZoneOut(BaseModel):
    id: int
    zone_name: str
    center_lat: float
    center_lon: float
    radius_meters: float
    water_level_cm: float
    rainfall_mm_hr: float
    risk_category: str
    class Config:
        from_attributes = True

# Congestion Schemas
class EventCongestionPredictRequest(BaseModel):
    event_name: str
    venue_name: str
    latitude: float
    longitude: float
    expected_attendees: int
    road_capacity_vph: float = 2000.0

class CongestionOut(BaseModel):
    event_name: str
    affected_radius_m: float
    predicted_speed_drop_percent: float
    expected_delay_minutes: float
    congestion_severity: str

# Routing Schemas
class RouteRequest(BaseModel):
    origin_lat: float
    origin_lon: float
    dest_lat: float
    dest_lon: float
    mode: str = "fastest" # fastest, smoothest, eco, emergency

class RouteWaypoint(BaseModel):
    lat: float
    lon: float
    name: Optional[str] = None

class RouteSegmentDetail(BaseModel):
    road_name: str
    length_km: float
    duration_minutes: float
    health_score: float
    flood_risk_level: str
    carbon_kg: float

class RouteResponse(BaseModel):
    mode: str
    total_distance_km: float
    total_duration_minutes: float
    avg_road_health_score: float
    max_flood_risk: str
    total_carbon_co2_kg: float
    waypoints: List[RouteWaypoint]
    segments: List[RouteSegmentDetail]

# Emergency Green Corridor Schemas
class EmergencyDispatchRequest(BaseModel):
    vehicle_identifier: str
    vehicle_type: str = "ambulance"
    start_lat: float
    start_lon: float
    dest_lat: float
    dest_lon: float

class EmergencyCorridorStatus(BaseModel):
    dispatch_id: int
    vehicle_identifier: str
    current_lat: float
    current_lon: float
    eta_seconds: int
    active_green_wave_signals: List[str]
    citizen_alert_broadcasted: bool

# Governance Schemas
class GovernanceSummary(BaseModel):
    total_potholes_detected: int
    critical_flood_zones: int
    active_emergency_corridors: int
    avg_city_road_health: float
    resolved_issues_today: int
    carbon_saved_kg: float
