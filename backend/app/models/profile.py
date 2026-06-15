"""
Pydantic models for user profile extraction and recommendation responses.
"""

from __future__ import annotations

from typing import List, Optional
from pydantic import BaseModel, Field

from app.models.scheme import Scheme


# ---------------------------------------------------------------------------
# Profile
# ---------------------------------------------------------------------------

class UserProfile(BaseModel):
    """Structured profile extracted from a free-text user message."""

    age: Optional[int] = Field(None, description="User's age in years")
    occupation: Optional[str] = Field(None, description="e.g. 'student', 'farmer', 'unemployed'")
    state: Optional[str] = Field(None, description="Indian state or UT name")
    income: Optional[float] = Field(None, description="Annual household income in INR")
    gender: Optional[str] = Field(None, description="'male', 'female', 'other', or None")
    caste_category: Optional[str] = Field(None, description="e.g. 'SC', 'ST', 'OBC', 'General'")


# ---------------------------------------------------------------------------
# Request / Response shapes
# ---------------------------------------------------------------------------

class ExtractProfileRequest(BaseModel):
    message: str = Field(
        ...,
        min_length=5,
        description="Free-text user message describing their background",
        examples=["I am a 20 year old student from Andhra Pradesh with family income below 8 lakh"],
    )


class ExtractProfileResponse(BaseModel):
    profile: UserProfile


class RecommendRequest(BaseModel):
    profile: UserProfile


class ScoredScheme(BaseModel):
    """A scheme annotated with its match score and matched reasons."""

    scheme: Scheme
    score: int = Field(..., description="Match score (higher = better fit)")
    match_reasons: List[str] = Field(
        default_factory=list,
        description="Human-readable reasons why this scheme matched",
    )


class RecommendResponse(BaseModel):
    profile: UserProfile
    recommendations: List[ScoredScheme]
    total: int
