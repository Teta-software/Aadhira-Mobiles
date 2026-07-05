"""
app/routers/admin_bookings.py

GET /admin/bookings        -> list/search/filter bookings (paginated)
GET /admin/bookings/{id}    -> single booking detail
PUT /admin/bookings/{id}    -> update status (handles cancellation slot sync)

All protected by get_current_admin.
"""

from typing import Optional

from bson import ObjectId
from bson.errors import InvalidId
from fastapi import APIRouter, Depends, HTTPException, Query, status
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.models.booking import BookingStatusUpdate, BookingOut
from app.core.time_utils import utc_now
from app.services.slot_service import recompute_slot_booked_count

router = APIRouter(prefix="/admin/bookings", tags=["Admin Bookings"])


def _booking_to_out(doc: dict) -> dict:
    return {
        "id": str(doc["_id"]),
        "name": doc["name"],
        "phone": doc["phone"],
        "brand": doc["brand"],
        "model": doc["model"],
        "problem_type": doc["problem_type"],
        "description": doc.get("description", ""),
        "service_type": doc["service_type"],
        "booking_date": doc["booking_date"],
        "time_slot": doc["time_slot"],
        "lat": doc.get("lat"),
        "lng": doc.get("lng"),
        "address": doc.get("address", ""),
        "distance_km": doc.get("distance_km"),
        "status": doc["status"],
        "created_at": doc["created_at"],
        "updated_at": doc["updated_at"],
    }


@router.get("")
async def list_bookings(
    search: Optional[str] = Query(None, description="Search by name or phone"),
    date: Optional[str] = Query(None, description="Filter by booking_date YYYY-MM-DD"),
    status_filter: Optional[str] = Query(None, alias="status", description="Filter by status"),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    admin: dict = Depends(get_current_admin),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    query: dict = {}

    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"phone": {"$regex": search, "$options": "i"}},
        ]

    if date:
        query["booking_date"] = date

    if status_filter:
        query["status"] = status_filter

    total = await db.bookings.count_documents(query)

    cursor = (
        db.bookings.find(query)
        .sort("created_at", -1)
        .skip((page - 1) * page_size)
        .limit(page_size)
    )
    bookings = await cursor.to_list(length=page_size)

    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "bookings": [_booking_to_out(b) for b in bookings],
    }


@router.get("/{booking_id}")
async def get_booking_detail(
    booking_id: str,
    admin: dict = Depends(get_current_admin),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    try:
        oid = ObjectId(booking_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid booking id.")

    booking = await db.bookings.find_one({"_id": oid})
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found.")

    return _booking_to_out(booking)


@router.put("/{booking_id}")
async def update_booking_status(
    booking_id: str,
    payload: BookingStatusUpdate,
    admin: dict = Depends(get_current_admin),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """
    Updates a booking's status. If the new status is "Cancelled" (or the
    booking is being un-cancelled), the corresponding slot's booked_count
    is recomputed from scratch directly off the bookings collection —
    this is what makes a cancelled slot "become available again"
    automatically, exactly as specified.
    """
    try:
        oid = ObjectId(booking_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid booking id.")

    booking = await db.bookings.find_one({"_id": oid})
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found.")

    await db.bookings.update_one(
        {"_id": oid},
        {
            "$set": {
                "status": payload.status.value,
                "updated_at": utc_now(),
            }
        },
    )

    # ── Re-sync the slot's booked_count from the bookings collection ───
    # This single call correctly handles:
    #   - Cancelling a booking -> booked_count decreases -> slot reopens
    #   - Un-cancelling a booking -> booked_count increases again
    #   - Any other status change -> count stays the same (still "active")
    await recompute_slot_booked_count(db, booking["booking_date"], booking["time_slot"])

    updated = await db.bookings.find_one({"_id": oid})
    return _booking_to_out(updated)



@router.delete("/{booking_id}")
async def delete_booking(
    booking_id: str,
    admin: dict = Depends(get_current_admin),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    try:
        oid = ObjectId(booking_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid booking id.")

    booking = await db.bookings.find_one({"_id": oid})
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found.")

    await db.bookings.delete_one({"_id": oid})

    # Re-sync slot counts since a booking disappeared
    await recompute_slot_booked_count(db, booking["booking_date"], booking["time_slot"])

    return {"detail": "Booking deleted."}