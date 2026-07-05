"""
app/models/booking.py

Pydantic models for the `bookings` collection.

Naming convention:
  - BookingCreate   -> what the customer-facing /booking endpoint accepts
  - BookingInDB     -> the full document shape stored in MongoDB
  - BookingOut      -> what's returned to the frontend (adds string id)
  - BookingStatusUpdate -> admin PATCH/PUT payload to change status
"""

from datetime import datetime
from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field, field_validator
from app.core.time_utils import utc_now


class BookingStatus(str, Enum):
    PENDING = "Pending"
    CONFIRMED = "Confirmed"
    IN_PROGRESS = "Repair In Progress"
    COMPLETED = "Completed"
    CANCELLED = "Cancelled"


class ServiceType(str, Enum):
    HOME_PICKUP = "Home Pickup"
    VISIT_SHOP = "Visit Shop"


# ─── Incoming payload from the public booking form ─────────────────────────

class BookingCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")
    brand: str
    model: str = Field(..., min_length=1, max_length=100)
    problem_type: str
    description: Optional[str] = ""
    service_type: ServiceType
    booking_date: str       # "YYYY-MM-DD"
    time_slot: str           # e.g. "9:00 AM – 11:00 AM"

    # location fields — only required for Home Pickup, validated in the route
    lat: Optional[float] = None
    lng: Optional[float] = None
    address: Optional[str] = ""
    distance_km: Optional[float] = None

    @field_validator("booking_date")
    @classmethod
    def validate_date_format(cls, v: str) -> str:
        try:
            datetime.strptime(v, "%Y-%m-%d")
        except ValueError:
            raise ValueError("booking_date must be in YYYY-MM-DD format")
        return v


# ─── Full DB document shape ──────────────────────────────────────────────────

class BookingInDB(BaseModel):
    name: str
    phone: str
    brand: str
    model: str
    problem_type: str
    description: Optional[str] = ""
    service_type: ServiceType
    booking_date: str
    time_slot: str
    lat: Optional[float] = None
    lng: Optional[float] = None
    address: Optional[str] = ""
    distance_km: Optional[float] = None
    status: BookingStatus = BookingStatus.PENDING
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)


# ─── What we send back to clients ───────────────────────────────────────────

class BookingOut(BaseModel):
    id: str
    name: str
    phone: str
    brand: str
    model: str
    problem_type: str
    description: Optional[str] = ""
    service_type: str
    booking_date: str
    time_slot: str
    lat: Optional[float] = None
    lng: Optional[float] = None
    address: Optional[str] = ""
    distance_km: Optional[float] = None
    status: str
    created_at: datetime
    updated_at: datetime


# ─── Admin: update booking status ──────────────────────────────────────────

class BookingStatusUpdate(BaseModel):
    status: BookingStatus
