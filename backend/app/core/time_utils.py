"""
app/core/time_utils.py

Single source of truth for "now" across the app. Using a shared
timezone-aware UTC datetime avoids the Python 3.12+ deprecation
warning on datetime.utcnow() and keeps every timestamp consistent.
"""

from datetime import datetime, timezone


def utc_now() -> datetime:
    return datetime.now(timezone.utc)
