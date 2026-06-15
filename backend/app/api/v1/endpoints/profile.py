"""
/api/v1/profile
POST /extract-profile  — extract structured profile from free text via OpenAI
"""

from fastapi import APIRouter, HTTPException

from app.models.profile import ExtractProfileRequest, ExtractProfileResponse
from app.services.profile_service import get_profile_service

router = APIRouter()


@router.post(
    "/extract-profile",
    response_model=ExtractProfileResponse,
    summary="Extract user profile from free-text message",
)
async def extract_profile(request: ExtractProfileRequest) -> ExtractProfileResponse:
    """
    Send a free-text description (e.g. *"I am a 20 year old student from Andhra Pradesh
    with family income below 8 lakh"*) and receive a structured `UserProfile` back.

    OpenAI is used to extract: age, occupation, state, income, gender, caste_category.
    """
    try:
        svc = get_profile_service()
        profile = await svc.extract(request.message)
        return ExtractProfileResponse(profile=profile)
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail=f"Profile extraction failed: {exc}",
        ) from exc
