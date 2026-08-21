from fastapi import APIRouter
from pydantic import BaseModel
from app.services.openrouter_service import openrouter_service

router = APIRouter(prefix="/ai-advisor", tags=["OpenRouter AI Advisor"])

class AdvisoryRequest(BaseModel):
    pothole_count: int = 4
    avg_depth_cm: float = 6.2
    flood_risk_level: str = "HIGH"

@router.post("/generate-advisory")
async def generate_ai_road_advisory(req: AdvisoryRequest):
    """
    Query OpenRouter AI model (Meta-Llama / GPT-4o) using user API key
    to generate real-time smart city mobility & engineering advisories.
    """
    res = await openrouter_service.generate_road_advisory(
        req.pothole_count,
        req.avg_depth_cm,
        req.flood_risk_level
    )
    return res
