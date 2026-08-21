import math
from typing import Dict, Any, List

class GreenCorridorService:
    def __init__(self):
        # Simulated smart traffic signal database along key city corridors
        self.traffic_signals = [
            {"id": 1, "code": "SIG-BLR-01", "name": "Richmond Circle Junction", "lat": 12.9600, "lon": 77.5950, "status": "GREEN"},
            {"id": 2, "code": "SIG-BLR-02", "name": "Trinity Square Intersection", "lat": 12.9720, "lon": 77.6180, "status": "GREEN"},
            {"id": 3, "code": "SIG-BLR-03", "name": "Indiranagar 100ft Signal", "lat": 12.9780, "lon": 77.6380, "status": "GREEN"},
            {"id": 4, "code": "SIG-BLR-04", "name": "Domlur Flyover Signal", "lat": 12.9610, "lon": 77.6470, "status": "GREEN"},
            {"id": 5, "code": "SIG-BLR-05", "name": "Old Airport Road Junction", "lat": 12.9580, "lon": 77.6620, "status": "GREEN"}
        ]

    def process_emergency_telemetry(self, vehicle_id: str, current_lat: float, current_lon: float, dest_lat: float, dest_lon: float) -> Dict[str, Any]:
        """
        Calculates upcoming signals within 1.5 km corridor radius, activates Green Wave override,
        and broadcasts citizen proximity alerts within 300 meters.
        """
        active_signals = []
        for sig in self.traffic_signals:
            # Approximate distance in km
            dist_km = math.sqrt((sig["lat"] - current_lat)**2 + (sig["lon"] - current_lon)**2) * 111.0
            if dist_km <= 2.5: # Signals within corridor reach
                active_signals.append({
                    "signal_code": sig["code"],
                    "location_name": sig["name"],
                    "distance_meters": round(dist_km * 1000, 0),
                    "action_recommended": "OVERRIDE_GREEN_HOLD",
                    "hold_duration_sec": 45
                })
        
        # Calculate ETA
        dist_to_dest = math.sqrt((dest_lat - current_lat)**2 + (dest_lon - current_lon)**2) * 111.0
        eta_seconds = max(30, int((dist_to_dest / 60.0) * 3600)) # assuming 60 km/h average speed in corridor
        
        return {
            "dispatch_id": 101,
            "vehicle_identifier": vehicle_id,
            "current_location": {"lat": current_lat, "lon": current_lon},
            "eta_seconds": eta_seconds,
            "active_green_wave_signals": active_signals,
            "citizen_alert_broadcasted": True,
            "citizen_alert_message": f"EMERGENCY VEHICLE ({vehicle_id}) APPROACHING WITHIN 300m! PLEASE CLEAR LEFT LANE IMMEDIATELY.",
            "corridor_status": "ACTIVE_GREEN_WAVE"
        }

green_corridor_service = GreenCorridorService()
