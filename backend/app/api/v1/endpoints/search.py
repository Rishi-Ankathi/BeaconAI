"""
/api/v1/search — Scheme search / eligibility filtering endpoints.
Business logic will be implemented in app/services/search_service.py.
"""

from fastapi import APIRouter, Query
from typing import Optional

router = APIRouter()


@router.get("/", summary="Search schemes by keyword or filters")
async def search_schemes(
    q: Optional[str] = Query(None, description="Free-text search query"),
    category: Optional[str] = Query(None, description="Scheme category filter"),
    state: Optional[str] = Query(None, description="State/region filter"),
) -> dict:
    """Search schemes using keyword and/or structured filters."""
    # TODO: delegate to SearchService
    return {"results": [], "query": q, "total": 0}
