import math
from typing import List, Dict, Any

class SpatialRoutingService:
    def calculate_distance_km(self, lat1: float, lon1: float, lat2: float, lon2: float) -> float:
        """Haversine distance formula"""
        R = 6371.0 # Earth radius in km
        dlat = math.radians(lat2 - lat1)
        dlon = math.radians(lon2 - lon1)
        a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
        return R * c

    def generate_route(self, origin_lat: float, origin_lon: float, dest_lat: float, dest_lon: float, mode: str = "fastest") -> Dict[str, Any]:
        """
        Multi-objective spatial routing engine balancing:
        - Travel time
        - Road health score (potholes/roughness)
        - Flood risk level
        - Carbon emissions (CO2)
        """
        direct_dist = self.calculate_distance_km(origin_lat, origin_lon, dest_lat, dest_lon)
        total_dist = round(direct_dist * 1.32, 2)
        
        # Generate 4 intermediate waypoints along the route
        num_points = 5
        waypoints = []
        for i in range(num_points):
            t = i / (num_points - 1)
            w_lat = round(origin_lat + t * (dest_lat - origin_lat) + (math.sin(t * math.pi) * 0.005 if mode == "smoothest" else 0.0), 5)
            w_lon = round(origin_lon + t * (dest_lon - origin_lon) + (math.cos(t * math.pi) * 0.004 if mode == "eco" else 0.0), 5)
            waypoints.append({"lat": w_lat, "lon": w_lon, "name": f"Node {i+1}"})

        # Multi-objective mode tuning
        if mode == "smoothest":
            # Avoids potholes: slightly longer, but highest road health
            avg_road_health = 92.5
            total_duration = round((total_dist / 38.0) * 60, 1) # ~38 km/h avg
            max_flood = "LOW"
            carbon_co2 = round(total_dist * 0.14, 2)
            segment_names = ["Inner Ring Corridor (Smooth)", "MG Road Flyover", "Residency Bypass", "Tech Park Link"]
        elif mode == "eco":
            # Optimizes carbon emissions: steady speed, low acceleration stops
            avg_road_health = 84.0
            total_duration = round((total_dist / 42.0) * 60, 1) # ~42 km/h smooth cruising
            max_flood = "LOW"
            carbon_co2 = round(total_dist * 0.09, 2) # Reduced CO2 footprint
            segment_names = ["Outer Green Expressway", "Eco Ring Road", "Peripheral Arterial", "Destination Connector"]
        elif mode == "emergency":
            # Priority Green Corridor: maximum speed, signal preemption
            avg_road_health = 88.0
            total_duration = round((total_dist / 70.0) * 60, 1) # 70 km/h clear emergency path
            max_flood = "LOW"
            carbon_co2 = round(total_dist * 0.18, 2)
            segment_names = ["Emergency Green Corridor 1", "Arterial Highway (Signals Cleared)", "Hospital Express Way"]
        else: # fastest
            avg_road_health = 72.0 # Standard road quality
            total_duration = round((total_dist / 45.0) * 60, 1)
            max_flood = "MODERATE"
            carbon_co2 = round(total_dist * 0.16, 2)
            segment_names = ["Central Main Road", "Subway Underpass", "Commercial District Main", "Terminal Road"]

        segments = []
        seg_dist = round(total_dist / len(segment_names), 2)
        for name in segment_names:
            segments.append({
                "road_name": name,
                "length_km": seg_dist,
                "duration_minutes": round(total_duration / len(segment_names), 1),
                "health_score": avg_road_health,
                "flood_risk_level": max_flood,
                "carbon_kg": round(carbon_co2 / len(segment_names), 2)
            })

        return {
            "mode": mode,
            "total_distance_km": total_dist,
            "total_duration_minutes": total_duration,
            "avg_road_health_score": avg_road_health,
            "max_flood_risk": max_flood,
            "total_carbon_co2_kg": carbon_co2,
            "waypoints": waypoints,
            "segments": segments
        }

routing_service = SpatialRoutingService()
