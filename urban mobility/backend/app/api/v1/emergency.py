from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from typing import List, Dict
import json
import asyncio
from app.schemas.schemas import EmergencyDispatchRequest, EmergencyCorridorStatus
from app.services.green_corridor import green_corridor_service

router = APIRouter(prefix="/emergency", tags=["Emergency Green Corridor AI"])

# WebSocket Manager for broadcasting emergency alerts
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception:
                pass

manager = ConnectionManager()

@router.post("/dispatch")
def activate_emergency_green_corridor(req: EmergencyDispatchRequest):
    """
    Activate Emergency Green Corridor mode for ambulance / fire truck.
    Calculates initial green wave traffic signal sequence and alerts citizens.
    """
    res = green_corridor_service.process_emergency_telemetry(
        req.vehicle_identifier,
        req.start_lat,
        req.start_lon,
        req.dest_lat,
        req.dest_lon
    )
    return res

@router.websocket("/ws/corridor/{vehicle_id}")
async def emergency_corridor_websocket(websocket: WebSocket, vehicle_id: str):
    """
    Real-time WebSocket endpoint streaming vehicle telemetry, updated green signal preemption holds,
    and citizen proximity notifications.
    """
    await manager.connect(websocket)
    try:
        # Initial status broadcast
        await websocket.send_json({
            "event": "CORRIDOR_INITIALIZED",
            "vehicle_id": vehicle_id,
            "status": "ACTIVE_GREEN_WAVE"
        })
        while True:
            data = await websocket.receive_text()
            payload = json.loads(data)
            
            lat = payload.get("lat", 12.9716)
            lon = payload.get("lon", 77.5946)
            dest_lat = payload.get("dest_lat", 12.9850)
            dest_lon = payload.get("dest_lon", 77.6100)
            
            telemetry_res = green_corridor_service.process_emergency_telemetry(vehicle_id, lat, lon, dest_lat, dest_lon)
            
            # Send updated telemetry back to driver & broadcast to citizen subscribers
            await websocket.send_json({
                "event": "TELEMETRY_UPDATE",
                "data": telemetry_res
            })
            await manager.broadcast({
                "event": "CITIZEN_PROXIMITY_ALERT",
                "vehicle_id": vehicle_id,
                "current_lat": lat,
                "current_lon": lon,
                "message": telemetry_res["citizen_alert_message"]
            })
    except WebSocketDisconnect:
        manager.disconnect(websocket)
