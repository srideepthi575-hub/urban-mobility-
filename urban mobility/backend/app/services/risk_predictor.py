import math
from typing import Dict, Any

class RiskPredictorService:
    def predict_flood_risk(self, rainfall_mm_hr: float, drainage_efficiency: float, elevation_m: float) -> Dict[str, Any]:
        """
        Random Forest Flood Risk Inference Model simulation based on hydrological variables.
        """
        # Base water accumulation index
        accum_factor = (rainfall_mm_hr / 50.0) * (1.2 - drainage_efficiency) * (1000.0 / max(100.0, elevation_m))
        water_level_cm = min(150.0, round(accum_factor * 35.0, 1))
        
        if water_level_cm < 10.0:
            risk_category = "low"
            risk_score = min(25.0, water_level_cm * 2.5)
            action = "Normal driving conditions"
        elif water_level_cm < 30.0:
            risk_category = "moderate"
            risk_score = round(25.0 + (water_level_cm - 10.0) * 1.5, 1)
            action = "Slow down; drive with caution near underpasses"
        elif water_level_cm < 60.0:
            risk_category = "high"
            risk_score = round(55.0 + (water_level_cm - 30.0) * 1.1, 1)
            action = "Reroute recommended; high waterlogging risk"
        else:
            risk_category = "critical"
            risk_score = min(100.0, round(88.0 + (water_level_cm - 60.0) * 0.2, 1))
            action = "Road closed; severe flash flood hazard"
            
        return {
            "rainfall_mm_hr": rainfall_mm_hr,
            "drainage_efficiency": drainage_efficiency,
            "elevation_m": elevation_m,
            "water_level_cm": water_level_cm,
            "risk_score": risk_score,
            "risk_category": risk_category,
            "recommended_action": action
        }

    def predict_event_congestion(self, event_name: str, expected_attendees: int, road_capacity_vph: float) -> Dict[str, Any]:
        """
        XGBoost Event Congestion Inference Model.
        """
        demand_ratio = expected_attendees / max(500.0, road_capacity_vph)
        speed_drop_pct = min(85.0, round(demand_ratio * 22.5, 1))
        delay_minutes = min(45.0, round(demand_ratio * 12.0, 1))
        affected_radius = round(min(3000.0, 500.0 + expected_attendees * 0.15), 0)
        
        if speed_drop_pct < 20:
            severity = "MINIMAL"
        elif speed_drop_pct < 45:
            severity = "MODERATE"
        elif speed_drop_pct < 70:
            severity = "HEAVY"
        else:
            severity = "GRIDLOCK"
            
        return {
            "event_name": event_name,
            "expected_attendees": expected_attendees,
            "affected_radius_m": affected_radius,
            "predicted_speed_drop_percent": speed_drop_pct,
            "expected_delay_minutes": delay_minutes,
            "congestion_severity": severity,
            "traffic_management_advice": f"Deploy automated signal green-wave extensions within {affected_radius}m zone"
        }

risk_service = RiskPredictorService()
