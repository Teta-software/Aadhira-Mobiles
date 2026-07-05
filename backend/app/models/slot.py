"""
app/models/slot.py

Pydantic models for the `slots` collection.

A "slot" is one (date, time_slot) pair, e.g. ("2025-07-01", "9:00 AM – 11:00 AM").
Slots are created lazily — the first time a date is queried, default slots
(from DEFAULT_TIME_SLOTS) are generated with default capacity, if they
don't already exist for that date.
"""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field
from app.core.time_utils import utc_now


# Canonical list of time slots offered — keep in sync with the frontend's
# TIME_SLOTS array in BookingForm.jsx
#
# 1-hour slots, 9 AM – 7 PM (10 slots/day). Each slot defaults to
# capacity 1 (see DEFAULT_SLOT_CAPACITY in core/config.py), so a single
# Pending/Confirmed/In-Progress booking is enough to close it — the
# admin can still open/close any individual slot from the dashboard
# regardless of bookings (e.g. to block off a lunch break or an
# hour they know they can't service).
DEFAULT_TIME_SLOTS = [
    "9:00 AM – 10:00 AM",
    "10:00 AM – 11:00 AM",
    "11:00 AM – 12:00 PM",
    "12:00 PM – 1:00 PM",
    "1:00 PM – 2:00 PM",
    "2:00 PM – 3:00 PM",
    "3:00 PM – 4:00 PM",
    "4:00 PM – 5:00 PM",
    "5:00 PM – 6:00 PM",
    "6:00 PM – 7:00 PM",
]


class SlotInDB(BaseModel):
    date: str             # "YYYY-MM-DD"
    time_slot: str
    capacity: int = 1
    booked_count: int = 0
    is_open: bool = True
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)


class SlotOut(BaseModel):
    id: str
    date: str
    time_slot: str
    capacity: int
    booked_count: int
    remaining: int
    is_open: bool
    # Computed status: "Open" | "Fully Booked" | "Closed"
    status: str


class SlotCapacityUpdate(BaseModel):
    capacity: int = Field(..., ge=1, le=20)


class SlotOpenUpdate(BaseModel):
    is_open: bool
