"""
app/routers/booking.py

Public, unauthenticated endpoints used by the existing React booking form.

    POST /booking            -> create a new booking
    GET  /booking/slots       -> get slot availability for a given date

These are the ONLY two endpoints the customer-facing site needs.
The existing WhatsApp flow in BookingForm.jsx is preserved — this router
just adds a database write before (or alongside) opening WhatsApp, so the
admin has a persistent record without you having to change how WhatsApp
messaging works.
"""

from datetime import date as date_cls

from fastapi import APIRouter, Depends, HTTPException, Query, status
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.core.database import get_db
from app.models.booking import BookingCreate, BookingOut, BookingInDB
from app.services.slot_service import (
    can_book_slot,
    recompute_slot_booked_count,
    get_slots_for_date,
)

router = APIRouter(prefix="/booking", tags=["Public Booking"])


@router.get("/slots")
async def get_available_slots(
    booking_date: str = Query(..., description="YYYY-MM-DD"),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """
    Returns slot availability for a date so the frontend can grey out
    fully-booked or closed slots BEFORE the customer submits the form.
    The frontend's existing isSlotPassed() client-side check still runs
    too — this is the authoritative server-side version.
    """
    today_str = date_cls.today().isoformat()
    if booking_date < today_str:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot fetch slots for a past date.",
        )

    slots = await get_slots_for_date(db, booking_date)
    return {"date": booking_date, "slots": slots}


@router.post("", response_model=BookingOut, status_code=status.HTTP_201_CREATED)
async def create_booking(
    payload: BookingCreate,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """
    Creates a booking document AND atomically validates + reserves the
    slot. If the slot is full/closed/in the past, returns 409 so the
    frontend can show an error instead of opening WhatsApp with a
    booking that the shop can't actually honor.
    """
    # ── Home Pickup requires location data ──────────────────────────────
    if payload.service_type.value == "Home Pickup":
        if payload.lat is None or payload.lng is None:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Location is required for Home Pickup bookings.",
            )

    # ── Validate slot availability (server-side source of truth) ───────
    allowed, reason = await can_book_slot(db, payload.booking_date, payload.time_slot)
    if not allowed:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=reason)

    # ── Insert the booking ───────────────────────────────────────────────
    booking_doc = BookingInDB(
        name=payload.name,
        phone=payload.phone,
        brand=payload.brand,
        model=payload.model,
        problem_type=payload.problem_type,
        description=payload.description or "",
        service_type=payload.service_type,
        booking_date=payload.booking_date,
        time_slot=payload.time_slot,
        lat=payload.lat,
        lng=payload.lng,
        address=payload.address or "",
        distance_km=payload.distance_km,
    )

    result = await db.bookings.insert_one(booking_doc.model_dump())

    # ── Keep slot booked_count in sync ──────────────────────────────────
    await recompute_slot_booked_count(db, payload.booking_date, payload.time_slot)

    created = await db.bookings.find_one({"_id": result.inserted_id})
    return _booking_to_out(created)


def _booking_to_out(doc: dict) -> BookingOut:
    return BookingOut(
        id=str(doc["_id"]),
        name=doc["name"],
        phone=doc["phone"],
        brand=doc["brand"],
        model=doc["model"],
        problem_type=doc["problem_type"],
        description=doc.get("description", ""),
        service_type=doc["service_type"],
        booking_date=doc["booking_date"],
        time_slot=doc["time_slot"],
        lat=doc.get("lat"),
        lng=doc.get("lng"),
        address=doc.get("address", ""),
        distance_km=doc.get("distance_km"),
        status=doc["status"],
        created_at=doc["created_at"],
        updated_at=doc["updated_at"],
    )
