"""
ChatService — placeholder.
Orchestrates prompt construction and Gemini chat completion calls.
Business logic to be implemented.
"""

from __future__ import annotations

import uuid
from typing import Optional

from app.core.gemini_client import get_gemini_client
from app.core.config import settings


class ChatService:
    """Manages conversation context and communicates with Gemini."""

    async def respond(
        self,
        message: str,
        conversation_id: Optional[str] = None,
    ) -> tuple[str, str]:
        """
        Returns (reply_text, conversation_id).
        TODO: implement context management, RAG retrieval, prompt building.
        """
        conv_id = conversation_id or str(uuid.uuid4())
        # Placeholder — replace with real Gemini call
        reply = "BeaconAI is not yet implemented."
        return reply, conv_id


def get_chat_service() -> ChatService:
    return ChatService()
