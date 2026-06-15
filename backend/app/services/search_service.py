"""
SearchService — placeholder.
Keyword and filter-based search over the schemes dataset.
Business logic to be implemented.
"""

from __future__ import annotations

from typing import List, Optional

from app.models.scheme import Scheme
from app.services.schemes_service import get_schemes_service


class SearchService:
    """Filter and rank schemes based on user query parameters."""

    def search(
        self,
        q: Optional[str] = None,
        category: Optional[str] = None,
        state: Optional[str] = None,
    ) -> List[Scheme]:
        # TODO: implement full-text search + filter logic
        schemes = get_schemes_service().get_all()
        return schemes


def get_search_service() -> SearchService:
    return SearchService()
