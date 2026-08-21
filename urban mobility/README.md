# SmartRoad AI: Intelligent Road Health, Mobility & Emergency Response Network

SmartRoad AI is a production-ready, full-stack, AI-powered smart city mobility platform built for Indian urban centers (e.g., Bengaluru, Mumbai, Delhi, Hyderabad). It integrates real-time computer vision, smartphone accelerometer telemetry, machine learning hydrological risk predictors, multi-criteria spatial A* routing, emergency green corridor signal preemption, and municipal governance analytics into a unified network.

---

## Architecture Overview

```
+-----------------------------------------------------------------------------------+
|                                  FRONTEND CLIENT                                  |
|            Next.js 15 App Router • TypeScript • Tailwind CSS • Leaflet            |
+----------------------------------------+------------------------------------------+
                                         |
                                         | REST & WebSockets
                                         v
+-----------------------------------------------------------------------------------+
|                                 FASTAPI BACKEND                                   |
|   Pydantic V2 • Async SQLAlchemy • Dijkstra/A* Solver • Green Wave Signal Engine  |
+----+-------------------+-------------------+-------------------+------------------+
     |                   |                   |                   |
     v                   v                   v                   v
+----+----+         +----+----+         +----+----+         +----+----+
| YOLOv8  |         | Random  |         | XGBoost |         |PostgreSQL|
| Vision  |         | Forest  |         | Event   |         | PostGIS  |
| Pothole |         | Flood   |         | Traffic |         | Spatial  |
+---------+         +---------+         +---------+         +---------+
```

---

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, Leaflet (React-Leaflet), Recharts, Lucide Icons.
- **Backend**: FastAPI (Python 3.11), SQLAlchemy, GeoAlchemy2, Pydantic V2, PyJWT, WebSockets.
- **AI Models**:
  - `YOLOv8`: Road surface anomaly & pothole detection from dashcam images/videos.
  - `Random Forest`: Road-level flood risk index model based on rainfall (mm/h), drainage, elevation.
  - `XGBoost`: Event-induced traffic speed degradation & bottleneck prediction.
- **Database**: PostgreSQL 16 + PostGIS extension.
- **DevOps**: Docker, Docker Compose, Azure Container Apps, Azure Bicep templates.

---

## System Modules

1. **Road Health Intelligence**: Computer Vision pothole bounding box detection + Smartphone IMU Accelerometer Z-axis peak bump detection (>1.8g threshold). Calculates composite Road Health Score (0-100).
2. **Flood Risk Prediction**: Predicts flash flood hazards at road level using Random Forest inference on rainfall intensity and drainage capacity.
3. **Event Congestion Prediction**: XGBoost model estimating travel delays and affected radius around major venues during matches, rallies, or festivals.
4. **Smart Multi-Criteria Route Optimization**: A* / Dijkstra multi-objective solver balancing Travel Time, Road Quality Score, Flood Safety, and CO2 emissions.
5. **Emergency Green Corridor AI**: Live WebSocket tracking for ambulances/fire trucks, Green Wave traffic signal recommendation engine, and 300m citizen proximity alert broadcaster.
6. **Municipal Governance Dashboard**: GIS heatmaps, pothole cluster analysis, flood zone monitor, and priority repair task dispatch registry.

---

## Getting Started

### 1. Local Development Setup with Docker Compose (Recommended)

Run the entire platform (PostGIS, Redis, FastAPI Backend, Next.js Frontend) with a single command:

```bash
docker-compose up --build
```

Access services:
- **Frontend App**: `http://localhost:3000`
- **Backend API Docs**: `http://localhost:8000/docs`
- **PostgreSQL Database**: `localhost:5432`

---

### 2. Manual Installation

#### Backend Setup

```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

#### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## AI Model Training Pipelines

To retrain the machine learning models:

```bash
# Train YOLOv8 Pothole Detection Model
python ai_models/pipelines/train_yolov8_pothole.py

# Train Random Forest Flood Risk Predictor
python ai_models/pipelines/train_flood_rf.py

# Train XGBoost Event Congestion Model
python ai_models/pipelines/train_congestion_xgb.py
```

---

## Running Test Suite

Backend API endpoints, spatial routing algorithms, and sensor threshold logic can be validated via Pytest:

```bash
cd backend
pytest tests/
```

---

## Azure Production Deployment Guide

Deploy the solution to Azure Container Apps and Azure DB for PostgreSQL using Azure CLI & Bicep:

```bash
# 1. Login to Azure
az login

# 2. Create Resource Group in South India
az group create --name SmartRoad-Prod-RG --location southindia

# 3. Deploy Bicep Infrastructure
az deployment group create \
  --resource-group SmartRoad-Prod-RG \
  --template-file azure-deployment.bicep
```

---

## License & Author
Built for Smart Cities & Urban Mobility Infrastructure.
