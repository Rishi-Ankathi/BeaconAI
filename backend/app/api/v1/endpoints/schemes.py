"""
/api/v1/schemes
Returns the full scheme catalogue.
"""

from fastapi import APIRouter, HTTPException

from app.models.scheme import SchemeList
from app.services.schemes_service import get_schemes_service

router = APIRouter()


@router.get("/", response_model=SchemeList, summary="List all active schemes")
async def list_schemes() -> SchemeList:
    """Return every active scheme in the dataset."""
    svc = get_schemes_service()
    schemes = svc.get_all(active_only=True)
    return SchemeList(schemes=schemes, total=len(schemes))


@router.get("/{scheme_id}", summary="Get a single scheme by ID")
async def get_scheme(scheme_id: str):
    """Return details for a specific scheme by its slug ID."""
    svc = get_schemes_service()
    scheme = svc.get_by_id(scheme_id)
    if scheme is None:
        raise HTTPException(status_code=404, detail=f"Scheme '{scheme_id}' not found")
    return scheme
