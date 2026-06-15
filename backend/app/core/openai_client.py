"""
OpenAI client singleton.
Business logic lives in services — this module only provides the client.
"""

from functools import lru_cache

from openai import AsyncOpenAI

from app.core.config import settings


@lru_cache(maxsize=1)
def get_openai_client() -> AsyncOpenAI:
    """Return a cached async OpenAI client."""
    return AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
