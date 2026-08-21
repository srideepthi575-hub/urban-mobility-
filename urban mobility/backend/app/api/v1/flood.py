from fastapi import APIRouter
from typing import List
from app.schemas.schemas import FloodPredictRequest, FloodZoneOut
from app.services.risk_predictor import risk_service

router = APIRouter(prefix="/flood", tags=["Flood Risk Intelligence"])

MOCK_FLOOD_ZONES = [
    {
        "id": 1,
        "zone_name": "Silk Board Underpass Junction",
        "center_lat": 12.9172,
        "center_lon": 77.6228,
        "radius_meters": 450.0,
        "water_level_cm": 42.0,
        "rainfall_mm_hr": 35.0,
        "risk_category": "high"
    },
    {
        "id": 2,
        "zone_name": "Bellandur Outer Ring Road",
        "center_lat": 12.9304,
        "center_lon": 77.6784,
        "radius_meters": 600.0,
        "water_level_cm": 68.0,
        "rainfall_mm_hr": 52.0,
        "risk_category": "critical"
    },
    {
        "id": 3,
        "zone_name": "Hebbal Flyover Service Road",
        "center_lat": 13.0358,
        "center_lon": 77.5970,
        "radius_meters": 300.0,
        "water_level_cm": 15.0,
        "rainfall_mm_hr": 20.0,
        "risk_category": "moderate"
    }
]

@router.post("/predict")
def predict_road_level_flood_risk(req: FloodPredictRequest):
    """
    Predict road-level flash flood risk score using Random Forest inference.
    """
    return risk_service.predict_flood_risk(req.rainfall_mm_hr, req.drainage_efficiency, req.elevation_m)

@router.get("/zones", response_model=List[FloodZoneOut])
def get_active_flood_risk_zones():
    """
    Retrieve real-time active flood risk zones across the urban road network.
    """
    return MOCK_FLOOD_ZONES
