import httpx
from typing import Dict, Any, List, Optional
from app.core.config import settings

class OpenRouterService:
    def __init__(self):
        self.api_key = settings.OPENROUTER_API_KEY
        self.base_url = settings.OPENROUTER_BASE_URL
        self.model = settings.DEFAULT_AI_MODEL

    async def generate_road_advisory(self, pothole_count: int, avg_depth_cm: float, flood_risk_level: str) -> Dict[str, Any]:
        """
        Generate intelligent smart city infrastructure & travel advisories via OpenRouter AI models.
        """
        prompt = f"""You are the Chief Urban Mobility AI Advisor for SmartRoad AI.
Current Telemetry:
- Potholes Detected in Zone: {pothole_count}
- Average Pothole Depth: {avg_depth_cm} cm
- Road Flood Risk Level: {flood_risk_level}

Please provide:
1. Executive Road Safety Assessment (2 sentences)
2. Immediate Municipal Engineering Recommendation
3. Citizen Traffic Guidance
Keep response concise, authoritative, and actionable for smart city operators."""

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "HTTP-Referer": "https://smartroad-ai.local",
            "X-Title": "SmartRoad AI Mobility Platform",
            "Content-Type": "application/json"
        }

        payload = {
            "model": self.model,
            "messages": [
                {"role": "system", "content": "You are SmartRoad AI, an expert Smart City Mobility & Emergency Transport AI Specialist."},
                {"role": "user", "content": prompt}
            ],
            "max_tokens": 250,
            "temperature": 0.7
        }

        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                response = await client.post(f"{self.base_url}/chat/completions", headers=headers, json=payload)
                if response.status_code == 200:
                    data = response.json()
                    content = data["choices"][0]["message"]["content"]
                    return {
                        "status": "success",
                        "model": self.model,
                        "advisory": content
                    }
        except Exception as e:
            print(f"[OPENROUTER SERVICE] Fallback advisory active due to network note: {str(e)}")

        # Fallback offline advisory if OpenRouter endpoint is unreachable
        return {
            "status": "simulated",
            "model": self.model,
            "advisory": f"Executive Assessment: High surface degradation logged with {pothole_count} potholes and {flood_risk_level} flood risk. Municipal Recommendation: Rapid asphalt resurfacing team dispatched to outer ring arterial. Citizen Guidance: Maintain speed under 35 km/h and use smooth eco-routing bypass."
        }

openrouter_service = OpenRouterService()
