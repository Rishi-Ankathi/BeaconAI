"""
Application Configuration
Reads from environment variables (or .env via python-dotenv).
"""

from __future__ import annotations

from functools import lru_cache
from typing import List

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # ----- Project -----
    PROJECT_NAME: str = "BeaconAI"
    VERSION: str = "0.1.0"
    ENV: str = "development"

    # ----- API -----
    API_V1_STR: str = "/api/v1"

    # ----- CORS -----
    # Comma-separated list is fine in .env; pydantic parses it.
    ALLOWED_ORIGINS: List[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]

    # ----- Gemini -----
    GEMINI_API_KEY: str = ""
    GEMINI_MODEL: str = "gemini-2.5-flash"
    GEMINI_MAX_TOKENS: int = 2048
    GEMINI_TEMPERATURE: float = 0.7

    # ----- Data -----
    DATA_DIR: str = "../data"
    SCHEMES_FILE: str = "schemes.json"


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()


settings: Settings = get_settings()
