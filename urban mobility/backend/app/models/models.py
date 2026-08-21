from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Enum as SQLEnum, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime, timezone
import enum
from app.core.database import Base

class UserRole(str, enum.Enum):
    CITIZEN = "citizen"
    EMERGENCY_DRIVER = "emergency_driver"
    TRAFFIC_CONTROLLER = "traffic_controller"
    MUNICIPAL_ADMIN = "municipal_admin"

class PotholeStatus(str, enum.Enum):
    REPORTED = "reported"
    VERIFIED = "verified"
    IN_REPAIR = "in_repair"
    REPAIRED = "repaired"

class FloodRiskLevel(str, enum.Enum):
    LOW = "low"
    MODERATE = "moderate"
    HIGH = "high"
    CRITICAL = "critical"

class SignalState(str, enum.Enum):
    RED = "RED"
    YELLOW = "YELLOW"
    GREEN = "GREEN"

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    role = Column(SQLEnum(UserRole), default=UserRole.CITIZEN)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class RoadSegment(Base):
    __tablename__ = "road_segments"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    start_lat = Column(Float, nullable=False)
    start_lon = Column(Float, nullable=False)
    end_lat = Column(Float, nullable=False)
    end_lon = Column(Float, nullable=False)
    length_km = Column(Float, default=1.0)
    base_speed_kmh = Column(Float, default=40.0)
    current_traffic_factor = Column(Float, default=1.0)  # 1.0 = normal, 2.5 = heavy jam
    road_health_score = Column(Float, default=85.0)  # 0-100 (100 = perfect)
    flood_risk_score = Column(Float, default=0.0)   # 0-100 (100 = flooded)
    carbon_factor = Column(Float, default=1.0)       # CO2 emission multiplier
    status = Column(String, default="active")

class PotholeDetection(Base):
    __tablename__ = "pothole_detections"
    id = Column(Integer, primary_key=True, index=True)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    depth_cm = Column(Float, default=5.0)
    area_sqm = Column(Float, default=0.25)
    confidence = Column(Float, default=0.92)
    severity_index = Column(Float, default=3.5) # 1-5 scale
    image_url = Column(String, nullable=True)
    detection_source = Column(String, default="camera_yolov8") # camera_yolov8 or accelerometer
    status = Column(SQLEnum(PotholeStatus), default=PotholeStatus.REPORTED)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class FloodZone(Base):
    __tablename__ = "flood_zones"
    id = Column(Integer, primary_key=True, index=True)
    zone_name = Column(String, index=True)
    center_lat = Column(Float, nullable=False)
    center_lon = Column(Float, nullable=False)
    radius_meters = Column(Float, default=500.0)
    water_level_cm = Column(Float, default=0.0)
    rainfall_mm_hr = Column(Float, default=0.0)
    drainage_efficiency = Column(Float, default=0.7) # 0 to 1
    risk_category = Column(SQLEnum(FloodRiskLevel), default=FloodRiskLevel.LOW)
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class EventTrafficZone(Base):
    __tablename__ = "event_traffic_zones"
    id = Column(Integer, primary_key=True, index=True)
    event_name = Column(String, nullable=False)
    venue_name = Column(String, nullable=False)
    center_lat = Column(Float, nullable=False)
    center_lon = Column(Float, nullable=False)
    radius_meters = Column(Float, default=1000.0)
    expected_crowd = Column(Integer, default=5000)
    traffic_delay_factor = Column(Float, default=1.8)
    start_time = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    end_time = Column(DateTime)

class EmergencyDispatch(Base):
    __tablename__ = "emergency_dispatches"
    id = Column(Integer, primary_key=True, index=True)
    vehicle_type = Column(String, default="ambulance") # ambulance or fire_truck
    vehicle_identifier = Column(String, nullable=False) # e.g. AMB-KA01-108
    start_lat = Column(Float, nullable=False)
    start_lon = Column(Float, nullable=False)
    dest_lat = Column(Float, nullable=False)
    dest_lon = Column(Float, nullable=False)
    current_lat = Column(Float, nullable=False)
    current_lon = Column(Float, nullable=False)
    speed_kmh = Column(Float, default=65.0)
    is_active = Column(Boolean, default=True)
    eta_seconds = Column(Integer, default=600)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class TrafficSignal(Base):
    __tablename__ = "traffic_signals"
    id = Column(Integer, primary_key=True, index=True)
    signal_code = Column(String, unique=True, index=True)
    location_name = Column(String, nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    current_state = Column(SQLEnum(SignalState), default=SignalState.RED)
    is_green_corridor_active = Column(Boolean, default=False)
    recommended_green_duration = Column(Integer, default=30) # seconds

class GovernanceIssue(Base):
    __tablename__ = "governance_issues"
    id = Column(Integer, primary_key=True, index=True)
    issue_type = Column(String, nullable=False) # pothole, flood_risk, traffic_signal_fault, accident
    title = Column(String, nullable=False)
    description = Column(Text)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    severity = Column(String, default="HIGH")
    status = Column(String, default="PENDING")
    assigned_department = Column(String, default="Road Works & Infrastructure")
    reported_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    resolved_at = Column(DateTime, nullable=True)
