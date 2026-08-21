import math
from typing import Dict, Any

class PotholeDetectorService:
    def __init__(self):
        # Peak detection threshold for Z-axis acceleration (1g = 9.81 m/s^2 baseline)
        self.ACCEL_PEAK_THRESHOLD_G = 1.8 
    
    def process_accelerometer_reading(self, ax: float, ay: float, az: float, speed_kmh: float) -> Dict[str, Any]:
        # Compute resultant acceleration magnitude normalized to g-force
        total_g = math.sqrt(ax**2 + ay**2 + az**2) / 9.81
        
        is_pothole = total_g >= self.ACCEL_PEAK_THRESHOLD_G and speed_kmh > 10.0
        
        if is_pothole:
            # Estimate severity based on peak magnitude (1 to 5 scale)
            severity = min(5.0, round(1.0 + (total_g - self.ACCEL_PEAK_THRESHOLD_G) * 2.5, 2))
            estimated_depth_cm = round(severity * 2.2, 1)
            estimated_area_sqm = round(severity * 0.12, 2)
            confidence = min(0.98, round(0.75 + (total_g - self.ACCEL_PEAK_THRESHOLD_G) * 0.15, 2))
            return {
                "detected": True,
                "severity_index": severity,
                "depth_cm": estimated_depth_cm,
                "area_sqm": estimated_area_sqm,
                "confidence": confidence,
                "source": "accelerometer",
                "peak_g": round(total_g, 2)
            }
        
        return {
            "detected": False,
            "peak_g": round(total_g, 2),
            "source": "accelerometer"
        }

    def process_image_simulated(self, image_bytes: bytes) -> Dict[str, Any]:
        """
        Simulate YOLOv8 Inference on image bytes.
        Returns detected bounding boxes, confidence, and severity.
        """
        # Simulated vision result based on image length hash
        seed = len(image_bytes) % 10
        pothole_count = max(1, seed % 4)
        
        detections = []
        for i in range(pothole_count):
            conf = min(0.97, round(0.85 + (i * 0.04), 2))
            depth = round(4.0 + (i * 2.1), 1)
            area = round(0.15 + (i * 0.1), 2)
            severity = round(min(5.0, 2.5 + i * 0.9), 1)
            detections.append({
                "box": [120 + i*40, 80 + i*30, 260 + i*40, 210 + i*30], # [xmin, ymin, xmax, ymax]
                "confidence": conf,
                "depth_cm": depth,
                "area_sqm": area,
                "severity_index": severity
            })
            
        avg_health_score = max(20.0, round(100.0 - sum(d["severity_index"] for d in detections) * 12.5, 1))
        
        return {
            "potholes_found": len(detections),
            "detections": detections,
            "overall_road_health_score": avg_health_score,
            "recommendation": "Urgent asphalt patching required" if avg_health_score < 60 else "Routine road inspection scheduled"
        }

pothole_service = PotholeDetectorService()
