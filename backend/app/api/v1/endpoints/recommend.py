"""
/api/v1/recommend
POST /  — rule-based scheme recommendations from a UserProfile
"""

from fastapi import APIRouter, Query

from app.models.profile import RecommendRequest, RecommendResponse
from app.services.recommend_service import get_recommend_service

router = APIRouter()


@router.post(
    "/",
    response_model=RecommendResponse,
    summary="Recommend schemes for a user profile",
)
async def recommend(
    request: RecommendRequest,
    top_k: int = Query(10, ge=1, le=50, description="Maximum number of results to return"),
) -> RecommendResponse:
    """
    Accept a structured `UserProfile` and return the top-matching welfare schemes,
    ranked by rule-based score.

    Each result includes:
    - The full `Scheme` object
    - A numeric `score`
    - Human-readable `match_reasons`
    """
    svc = get_recommend_service()
    return svc.recommend(profile=request.profile, top_k=top_k)
