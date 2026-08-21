from fastapi import APIRouter
from app.api.v1 import auth, road_health, flood, congestion, routing, emergency, governance, ai_advisor

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(road_health.router)
api_router.include_router(flood.router)
api_router.include_router(congestion.router)
api_router.include_router(routing.router)
api_router.include_router(emergency.router)
api_router.include_router(governance.router)
api_router.include_router(ai_advisor.router)
