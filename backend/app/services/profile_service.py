"""
ProfileService
Uses OpenAI structured outputs to extract a UserProfile from free text.
"""

from __future__ import annotations

import json
import logging
from typing import Optional

from openai import AsyncOpenAI

from app.core.config import settings
from app.core.openai_client import get_openai_client
from app.models.profile import UserProfile

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# System prompt
# ---------------------------------------------------------------------------

_SYSTEM_PROMPT = """
You are a data-extraction assistant for BeaconAI, an Indian government welfare scheme discovery platform.

Extract the following fields from the user's message and return them as a JSON object.
Return ONLY valid JSON — no markdown, no explanation.

Fields to extract:
- age (integer or null)
- occupation (string: "student", "farmer", "unemployed", "salaried", "self-employed", "daily-wage", "homemaker", or null)
- state (string: full Indian state/UT name in English, or null)
- income (float: annual household income in INR — convert if given in "lakh": 1 lakh = 100000; or null if not mentioned)
- gender (string: "male", "female", "other", or null)
- caste_category (string: "SC", "ST", "OBC", "EWS", "General", or null)

Example output:
{
  "age": 20,
  "occupation": "student",
  "state": "Andhra Pradesh",
  "income": 800000,
  "gender": null,
  "caste_category": null
}
""".strip()


class ProfileService:
    """Extracts a structured UserProfile from a free-text message via OpenAI."""

    def __init__(self, client: Optional[AsyncOpenAI] = None) -> None:
        self._client = client or get_openai_client()

    async def extract(self, message: str) -> UserProfile:
        """
        Call OpenAI to extract profile fields from a natural-language message.
        Falls back to an empty UserProfile on parse errors.
        """
        try:
            response = await self._client.chat.completions.create(
                model=settings.OPENAI_MODEL,
                temperature=0,           # deterministic extraction
                max_tokens=256,
                response_format={"type": "json_object"},
                messages=[
                    {"role": "system", "content": _SYSTEM_PROMPT},
                    {"role": "user", "content": message},
                ],
            )
            raw_json = response.choices[0].message.content or "{}"
            data = json.loads(raw_json)
            return UserProfile(**data)

        except json.JSONDecodeError as exc:
            logger.warning("Failed to parse OpenAI JSON response: %s", exc)
            return UserProfile()

        except Exception as exc:
            logger.error("OpenAI extraction error: %s", exc, exc_info=True)
            raise


def get_profile_service() -> ProfileService:
    return ProfileService()
