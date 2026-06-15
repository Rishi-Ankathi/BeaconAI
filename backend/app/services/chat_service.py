"""
ChatService — placeholder.
Orchestrates prompt construction and OpenAI chat completion calls.
Business logic to be implemented.
"""

from __future__ import annotations

import uuid
from typing import Optional

from app.core.openai_client import get_openai_client
from app.core.config import settings


class ChatService:
    """Manages conversation context and communicates with OpenAI."""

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
        # Placeholder — replace with real OpenAI call
        reply = "BeaconAI is not yet implemented."
        return reply, conv_id


def get_chat_service() -> ChatService:
    return ChatService()
