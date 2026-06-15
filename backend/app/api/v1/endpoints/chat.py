"""
/api/v1/chat — AI chat / Q&A endpoints.
Business logic (prompt building, OpenAI calls) will live in app/services/chat_service.py.
"""

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    conversation_id: str | None = None


class ChatResponse(BaseModel):
    reply: str
    conversation_id: str


@router.post("/", response_model=ChatResponse, summary="Send a chat message to BeaconAI")
async def chat(request: ChatRequest) -> ChatResponse:
    """Process a user message and return an AI-generated reply."""
    # TODO: delegate to ChatService
    return ChatResponse(reply="Not implemented yet.", conversation_id=request.conversation_id or "")
