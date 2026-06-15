"""
Pydantic models for Scheme domain objects.
These are the canonical data shapes used across the API.
"""

from __future__ import annotations

from typing import List, Optional
from pydantic import BaseModel, Field


class EligibilityCriteria(BaseModel):
    """Nested eligibility block within a scheme."""

    min_age: Optional[int] = Field(None, description="Minimum applicant age")
    max_age: Optional[int] = Field(None, description="Maximum applicant age")
    gender: Optional[str] = Field(None, description="Eligible gender(s), e.g. 'all', 'female'")
    income_limit_annual: Optional[float] = Field(None, description="Max annual household income (INR)")
    caste_categories: List[str] = Field(default_factory=list, description="e.g. ['SC', 'ST', 'OBC']")
    occupation: Optional[str] = Field(None, description="Target occupation e.g. 'farmer', 'student'")
    additional: Optional[str] = Field(None, description="Free-text additional criteria")


class Scheme(BaseModel):
    """A single welfare / government scheme."""

    id: str = Field(..., description="Unique scheme identifier (slug)")
    name: str = Field(..., description="Official scheme name")
    ministry: Optional[str] = Field(None, description="Sponsoring ministry or department")
    category: str = Field(..., description="High-level category e.g. 'education', 'health'")
    state: Optional[str] = Field(None, description="State/UT scope; null means central/national")
    description: str = Field(..., description="Short human-readable description")
    benefits: List[str] = Field(default_factory=list, description="List of benefit bullet-points")
    required_documents: List[str] = Field(default_factory=list, description="Documents needed to apply")
    eligibility: EligibilityCriteria = Field(default_factory=EligibilityCriteria)
    application_url: Optional[str] = Field(None, description="Official application portal URL")
    tags: List[str] = Field(default_factory=list, description="Search keywords / labels")
    is_active: bool = Field(True, description="Whether the scheme is currently active")


class SchemeList(BaseModel):
    schemes: List[Scheme]
    total: int
