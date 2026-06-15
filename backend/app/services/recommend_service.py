"""
RecommendService
Rule-based scheme matching and scoring against a UserProfile.

Scoring rubric (each rule contributes points):
  +30  occupation matches scheme's required occupation exactly
  +25  income is within the scheme's annual income limit
  +20  state matches scheme's state (or scheme is national)
  +15  age falls within scheme's min/max age range
  +10  gender matches (or scheme accepts all)
   +5  caste_category is in scheme's allowed caste_categories (if any specified)

Schemes with score == 0 are excluded from results.
Results are sorted by score descending.
"""

from __future__ import annotations

import logging
from typing import List, Optional

from app.models.profile import UserProfile, ScoredScheme, RecommendResponse
from app.models.scheme import Scheme
from app.services.schemes_service import get_schemes_service

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Scoring weights
# ---------------------------------------------------------------------------
W_OCCUPATION = 30
W_INCOME     = 25
W_STATE      = 20
W_AGE        = 15
W_GENDER     = 10
W_CASTE      = 5


class RecommendService:
    """
    Matches schemes against a structured UserProfile using rule-based scoring.
    No ML — purely deterministic eligibility logic.
    """

    def __init__(self) -> None:
        self._schemes_svc = get_schemes_service()

    # ------------------------------------------------------------------
    # Public API
    # ------------------------------------------------------------------

    def recommend(
        self,
        profile: UserProfile,
        top_k: int = 10,
    ) -> RecommendResponse:
        """
        Score all active schemes against *profile* and return the top_k matches.
        Schemes that score 0 are excluded entirely.
        """
        schemes = self._schemes_svc.get_all(active_only=True)
        scored: List[ScoredScheme] = []

        for scheme in schemes:
            score, reasons = self._score(profile, scheme)
            if score > 0:
                scored.append(ScoredScheme(scheme=scheme, score=score, match_reasons=reasons))

        scored.sort(key=lambda x: x.score, reverse=True)
        top = scored[:top_k]

        return RecommendResponse(
            profile=profile,
            recommendations=top,
            total=len(top),
        )

    # ------------------------------------------------------------------
    # Scoring logic
    # ------------------------------------------------------------------

    def _score(
        self,
        profile: UserProfile,
        scheme: Scheme,
    ) -> tuple[int, List[str]]:
        """Return (total_score, list_of_match_reason_strings)."""
        score = 0
        reasons: List[str] = []
        e = scheme.eligibility   # shorthand

        # --- Occupation ---
        if e.occupation:
            if profile.occupation and self._occupations_match(profile.occupation, e.occupation):
                score += W_OCCUPATION
                reasons.append(f"Occupation '{profile.occupation}' matches scheme target '{e.occupation}'")
        else:
            # Scheme open to all occupations — give partial credit so it's still surfaced
            score += W_OCCUPATION // 2
            reasons.append("Scheme open to all occupations")

        # --- Income ---
        if e.income_limit_annual is not None:
            if profile.income is not None:
                if profile.income <= e.income_limit_annual:
                    score += W_INCOME
                    reasons.append(
                        f"Income ₹{profile.income:,.0f} is within limit of ₹{e.income_limit_annual:,.0f}"
                    )
                else:
                    # Income too high → hard fail; return 0 early
                    return 0, []
            else:
                # Income not provided — assume eligible but no bonus
                score += W_INCOME // 2
                reasons.append("Income limit applies; your income was not specified")
        else:
            score += W_INCOME
            reasons.append("No income limit for this scheme")

        # --- State ---
        if scheme.state is None:
            # National scheme — accessible from any state
            score += W_STATE
            reasons.append("National scheme — available across all states")
        elif profile.state and self._states_match(profile.state, scheme.state):
            score += W_STATE
            reasons.append(f"Scheme is available in {scheme.state}")
        # else: state mismatch — no points, but not a hard disqualifier (national travel etc.)

        # --- Age ---
        if e.min_age is not None or e.max_age is not None:
            if profile.age is not None:
                age_ok = True
                if e.min_age is not None and profile.age < e.min_age:
                    age_ok = False
                if e.max_age is not None and profile.age > e.max_age:
                    age_ok = False
                if age_ok:
                    score += W_AGE
                    reasons.append(f"Age {profile.age} is within eligible range")
                else:
                    # Hard disqualifier on age
                    return 0, []
            else:
                score += W_AGE // 2
                reasons.append("Age criteria applies; your age was not specified")
        else:
            score += W_AGE
            reasons.append("No age restriction for this scheme")

        # --- Gender ---
        scheme_gender = (e.gender or "all").lower()
        if scheme_gender in ("all", "any"):
            score += W_GENDER
            reasons.append("Scheme is open to all genders")
        elif profile.gender and profile.gender.lower() == scheme_gender:
            score += W_GENDER
            reasons.append(f"Gender '{profile.gender}' matches scheme eligibility")
        # else: gender mismatch — partial miss, not a hard fail

        # --- Caste category ---
        if e.caste_categories:
            if profile.caste_category and profile.caste_category.upper() in [
                c.upper() for c in e.caste_categories
            ]:
                score += W_CASTE
                reasons.append(f"Caste category '{profile.caste_category}' is eligible")
            # else: no match on caste — no bonus but not disqualified
        else:
            score += W_CASTE
            reasons.append("No caste restriction for this scheme")

        return score, reasons

    # ------------------------------------------------------------------
    # Match helpers
    # ------------------------------------------------------------------

    @staticmethod
    def _occupations_match(user_occ: str, scheme_occ: str) -> bool:
        """Fuzzy occupation match — handles synonyms."""
        SYNONYMS: dict[str, list[str]] = {
            "farmer":       ["farmer", "agriculture", "cultivator", "kisan"],
            "student":      ["student", "scholar", "pupil"],
            "unemployed":   ["unemployed", "jobless"],
            "salaried":     ["salaried", "employee", "worker"],
            "self-employed":["self-employed", "entrepreneur", "business"],
            "daily-wage":   ["daily-wage", "labourer", "labor"],
            "homemaker":    ["homemaker", "housewife", "homemaker"],
        }
        u = user_occ.lower().strip()
        s = scheme_occ.lower().strip()
        if u == s:
            return True
        for canonical, variants in SYNONYMS.items():
            if u in variants and s in variants:
                return True
            if u == canonical and s in variants:
                return True
            if s == canonical and u in variants:
                return True
        return False

    @staticmethod
    def _states_match(user_state: str, scheme_state: str) -> bool:
        """Case-insensitive state match with common abbreviation support."""
        STATE_ALIASES: dict[str, list[str]] = {
            "andhra pradesh": ["ap", "andhra"],
            "telangana":      ["tg", "ts"],
            "maharashtra":    ["mh", "maharashtra"],
            "uttar pradesh":  ["up"],
            "madhya pradesh": ["mp"],
            "west bengal":    ["wb"],
            "jammu and kashmir": ["j&k", "jk"],
        }
        u = user_state.lower().strip()
        s = scheme_state.lower().strip()
        if u == s:
            return True
        for full, aliases in STATE_ALIASES.items():
            if (u == full or u in aliases) and (s == full or s in aliases):
                return True
        return False


def get_recommend_service() -> RecommendService:
    return RecommendService()
