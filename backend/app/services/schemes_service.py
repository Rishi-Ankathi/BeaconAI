"""
SchemesService
Loads, caches, and exposes the schemes.json dataset.
"""

from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path
from typing import List, Optional

from app.core.config import settings
from app.models.scheme import Scheme


class SchemesService:
    """
    Reads scheme data from the JSON dataset on first access and caches it
    in memory for the lifetime of the process.
    """

    def __init__(self) -> None:
        self._schemes: List[Scheme] = []
        self._loaded: bool = False

    # ------------------------------------------------------------------
    # Internal helpers
    # ------------------------------------------------------------------

    def _resolve_data_path(self) -> Path:
        """
        Resolve the path to schemes.json relative to this file's location
        so it works regardless of the working directory uvicorn is started from.
        """
        # backend/app/services/ → backend/ → data/
        base = Path(__file__).resolve().parent.parent.parent.parent
        return base / settings.DATA_DIR.lstrip("../") / settings.SCHEMES_FILE

    def _load(self) -> None:
        """Parse schemes.json into validated Scheme objects."""
        path = self._resolve_data_path()
        if not path.exists():
            raise FileNotFoundError(
                f"schemes.json not found at '{path}'. "
                "Check DATA_DIR in your .env file."
            )
        raw = json.loads(path.read_text(encoding="utf-8"))
        self._schemes = [Scheme(**item) for item in raw.get("schemes", [])]
        self._loaded = True

    def _ensure_loaded(self) -> None:
        if not self._loaded:
            self._load()

    # ------------------------------------------------------------------
    # Public API
    # ------------------------------------------------------------------

    def get_all(self, active_only: bool = True) -> List[Scheme]:
        """Return all schemes, optionally filtering to active ones only."""
        self._ensure_loaded()
        if active_only:
            return [s for s in self._schemes if s.is_active]
        return list(self._schemes)

    def get_by_id(self, scheme_id: str) -> Optional[Scheme]:
        """Return a single scheme by its slug ID, or None if not found."""
        self._ensure_loaded()
        return next((s for s in self._schemes if s.id == scheme_id), None)

    def reload(self) -> None:
        """Force a reload from disk (useful for hot-swapping data in dev)."""
        self._loaded = False
        self._load()


@lru_cache(maxsize=1)
def get_schemes_service() -> SchemesService:
    """Return the process-wide singleton SchemesService."""
    return SchemesService()
