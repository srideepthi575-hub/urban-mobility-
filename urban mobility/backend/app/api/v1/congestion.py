from fastapi import APIRouter
from app.schemas.schemas import EventCongestionPredictRequest, CongestionOut
from app.services.risk_predictor import risk_service

router = APIRouter(prefix="/congestion", tags=["Event Congestion Prediction"])

@router.post("/predict-event", response_model=CongestionOut)
def predict_event_traffic_impact(req: EventCongestionPredictRequest):
    """
    Predict event-induced traffic congestion, bottleneck zones, and travel delay using XGBoost.
    """
    res = risk_service.predict_event_congestion(req.event_name, req.expected_attendees, req.road_capacity_vph)
    return {
        "event_name": res["event_name"],
        "affected_radius_m": res["affected_radius_m"],
        "predicted_speed_drop_percent": res["predicted_speed_drop_percent"],
        "expected_delay_minutes": res["expected_delay_minutes"],
        "congestion_severity": res["congestion_severity"]
    }
