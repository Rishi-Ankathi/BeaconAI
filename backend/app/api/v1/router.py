"""
API v1 — Root Router
Aggregates all endpoint routers under /api/v1.
"""

from fastapi import APIRouter

from app.api.v1.endpoints import schemes, search, chat, profile, recommend

api_router = APIRouter()

api_router.include_router(schemes.router,   prefix="/schemes",         tags=["schemes"])
api_router.include_router(search.router,    prefix="/search",          tags=["search"])
api_router.include_router(chat.router,      prefix="/chat",            tags=["chat"])
api_router.include_router(profile.router,   prefix="/profile",         tags=["profile"])
api_router.include_router(recommend.router, prefix="/recommend",       tags=["recommend"])
