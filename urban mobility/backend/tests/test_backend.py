import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "online"

def test_pothole_list():
    response = client.get("/api/v1/road-health/potholes")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0

def test_accelerometer_pothole_detection():
    payload = {
        "latitude": 12.9716,
        "longitude": 77.5946,
        "ax": 0.5,
        "ay": 0.3,
        "az": 2.2, # exceeds 1.8g peak threshold
        "speed_kmh": 45.0
    }
    response = client.post("/api/v1/road-health/detect/accelerometer", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["detected"] is True
    assert data["severity_index"] > 1.0

def test_flood_prediction():
    payload = {
        "latitude": 12.9172,
        "longitude": 77.6228,
        "rainfall_mm_hr": 45.0,
        "drainage_efficiency": 0.5,
        "elevation_m": 820.0
    }
    response = client.post("/api/v1/flood/predict", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "risk_category" in data
    assert data["risk_category"] in ["low", "moderate", "high", "critical"]

def test_route_optimization():
    payload = {
        "origin_lat": 12.9716,
        "origin_lon": 77.5946,
        "dest_lat": 12.9304,
        "dest_lon": 77.6784,
        "mode": "smoothest"
    }
    response = client.post("/api/v1/routing/optimize", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["mode"] == "smoothest"
    assert data["total_distance_km"] > 0
    assert len(data["waypoints"]) > 0

def test_emergency_dispatch():
    payload = {
        "vehicle_identifier": "AMB-KA01-999",
        "vehicle_type": "ambulance",
        "start_lat": 12.9716,
        "start_lon": 77.5946,
        "dest_lat": 12.9850,
        "dest_lon": 77.6100
    }
    response = client.post("/api/v1/emergency/dispatch", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["corridor_status"] == "ACTIVE_GREEN_WAVE"
    assert len(data["active_green_wave_signals"]) > 0
