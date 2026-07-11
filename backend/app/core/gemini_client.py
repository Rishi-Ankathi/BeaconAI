"""
Gemini client singleton.
Business logic lives in services — this module only provides the client.
"""

from functools import lru_cache

from google import genai

from app.core.config import settings


@lru_cache(maxsize=1)
def get_gemini_client() -> genai.Client:
    """Return a cached Gemini client."""
    return genai.Client(api_key=settings.GEMINI_API_KEY)
