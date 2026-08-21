from fastapi import APIRouter
from app.schemas.schemas import RouteRequest, RouteResponse
from app.services.spatial_routing import routing_service

router = APIRouter(prefix="/routing", tags=["Smart Route Optimization"])

@router.post("/optimize", response_model=RouteResponse)
def compute_optimal_multi_factor_route(req: RouteRequest):
    """
    Calculate optimal spatial route based on multi-objective cost function:
    Travel Time + Road Quality Score + Flood Safety + Carbon Footprint.
    Modes supported: 'fastest', 'smoothest', 'eco', 'emergency'.
    """
    return routing_service.generate_route(req.origin_lat, req.origin_lon, req.dest_lat, req.dest_lon, req.mode)
