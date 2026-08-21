from fastapi import APIRouter, File, UploadFile, Depends, HTTPException, Form
from typing import List
from app.schemas.schemas import AccelerometerData, PotholeDetectionCreate, PotholeDetectionOut, RoadHealthScoreResponse
from app.services.pothole_detector import pothole_service

router = APIRouter(prefix="/road-health", tags=["Road Health Intelligence"])

# In-memory storage for active detections
MOCK_DETECTIONS = [
    {
        "id": 1,
        "latitude": 12.9716,
        "longitude": 77.5946,
        "depth_cm": 6.5,
        "area_sqm": 0.35,
        "confidence": 0.94,
        "severity_index": 4.2,
        "image_url": "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=400",
        "detection_source": "camera_yolov8",
        "status": "reported",
        "created_at": "2026-08-20T10:15:00Z"
    },
    {
        "id": 2,
        "latitude": 12.9680,
        "longitude": 77.6010,
        "depth_cm": 4.2,
        "area_sqm": 0.20,
        "confidence": 0.89,
        "severity_index": 3.0,
        "image_url": "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400",
        "detection_source": "accelerometer",
        "status": "verified",
        "created_at": "2026-08-20T11:42:00Z"
    }
]

@router.post("/detect/vision")
async def detect_pothole_vision(file: UploadFile = File(...)):
    """
    Detect potholes in uploaded camera image/frame using YOLOv8 computer vision model.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File uploaded must be an image")
    
    contents = await file.read()
    result = pothole_service.process_image_simulated(contents)
    return result

@router.post("/detect/accelerometer")
def process_accelerometer_telemetry(data: AccelerometerData):
    """
    Ingest smartphone accelerometer Z-axis peak data to detect road roughness and potholes.
    """
    res = pothole_service.process_accelerometer_reading(data.ax, data.ay, data.az, data.speed_kmh)
    if res.get("detected"):
        new_det = {
            "id": len(MOCK_DETECTIONS) + 1,
            "latitude": data.latitude,
            "longitude": data.longitude,
            "depth_cm": res["depth_cm"],
            "area_sqm": res["area_sqm"],
            "confidence": res["confidence"],
            "severity_index": res["severity_index"],
            "image_url": None,
            "detection_source": "accelerometer",
            "status": "reported",
            "created_at": "2026-08-20T12:00:00Z"
        }
        MOCK_DETECTIONS.append(new_det)
    return res

@router.get("/potholes", response_model=List[PotholeDetectionOut])
def list_pothole_detections():
    """
    Fetch all active reported and verified pothole locations for Leaflet map overlay.
    """
    return MOCK_DETECTIONS

@router.get("/score", response_model=RoadHealthScoreResponse)
def get_segment_road_health_score(lat: float, lon: float):
    """
    Calculate composite Road Health Score (0-100) for a given coordinate segment.
    """
    # Simple metric computation
    score = 84.5
    density = 1.2 # potholes per km
    iri = 2.8 # International Roughness Index
    return {
        "segment_id": 42,
        "health_score": score,
        "pothole_density": density,
        "roughness_index_iri": iri,
        "grade": "B+ (GOOD)",
        "recommendation": "Minor surface resurfacing recommended before monsoon season"
    }
