import os
from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "SmartRoad AI Mobility Platform"
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = "SMARTROAD_AI_SUPER_SECRET_JWT_KEY_PROD_2026_SECURE"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    
    # Database Settings
    POSTGRES_SERVER: str = os.getenv("POSTGRES_SERVER", "localhost")
    POSTGRES_PORT: str = os.getenv("POSTGRES_PORT", "5432")
    POSTGRES_USER: str = os.getenv("POSTGRES_USER", "postgres")
    POSTGRES_PASSWORD: str = os.getenv("POSTGRES_PASSWORD", "postgres")
    POSTGRES_DB: str = os.getenv("POSTGRES_DB", "smartroad_db")
    
    @property
    def DATABASE_URL(self) -> str:
        return f"postgresql+asyncpg://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@{self.POSTGRES_SERVER}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"

    @property
    def SYNC_DATABASE_URL(self) -> str:
        return f"postgresql://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@{self.POSTGRES_SERVER}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"

    # OpenRouter API Integration
    OPENROUTER_API_KEY: str = os.getenv("OPENROUTER_API_KEY", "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")
    OPENROUTER_BASE_URL: str = os.getenv("OPENROUTER_BASE_URL", "https://openrouter.ai/api/v1")
    DEFAULT_AI_MODEL: str = os.getenv("DEFAULT_AI_MODEL", "meta-llama/llama-3.3-70b-instruct")

    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://127.0.0.1:3000", "*"]
    
    # AI Model Paths
    YOLO_MODEL_PATH: str = os.getenv("YOLO_MODEL_PATH", "ai_models/weights/pothole_yolov8.pt")
    FLOOD_MODEL_PATH: str = os.getenv("FLOOD_MODEL_PATH", "ai_models/weights/flood_rf.pkl")
    CONGESTION_MODEL_PATH: str = os.getenv("CONGESTION_MODEL_PATH", "ai_models/weights/congestion_xgb.pkl")

    class Config:
        case_sensitive = True

settings = Settings()
