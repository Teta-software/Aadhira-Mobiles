"""
app/routers/admin_slots.py

GET /admin/slots             -> view all slots for a date (or date range)
PUT /admin/slots/{id}         -> update capacity and/or open/closed state

Protected by get_current_admin.
"""

from datetime import date as date_cls

from bson import ObjectId
from bson.errors import InvalidId
from fastapi import APIRouter, Depends, HTTPException, Query
from motor.motor_asyncio import AsyncIOMotorDatabase
from pydantic import BaseModel, Field

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.core.time_utils import utc_now
from app.services.slot_service import (
    get_slots_for_date,
    compute_status,
    ensure_slots_for_date,
)

router = APIRouter(prefix="/admin/slots", tags=["Admin Slots"])


class SlotUpdateRequest(BaseModel):
    """
    Either or both fields may be sent. capacity, if provided, must be
    >= current booked_count (you can't shrink capacity below what's
    already booked — the API enforces this, see route below).
    """
    capacity: int | None = Field(None, ge=1, le=20)
    is_open: bool | None = None


@router.get("")
async def list_slots(
    date: str = Query(..., description="YYYY-MM-DD"),
    admin: dict = Depends(get_current_admin),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    slots = await get_slots_for_date(db, date)
    return {"date": date, "slots": slots}


@router.put("/{slot_id}")
async def update_slot(
    slot_id: str,
    payload: SlotUpdateRequest,
    admin: dict = Depends(get_current_admin),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    try:
        oid = ObjectId(slot_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid slot id.")

    slot = await db.slots.find_one({"_id": oid})
    if not slot:
        raise HTTPException(status_code=404, detail="Slot not found.")

    update_fields: dict = {}

    if payload.capacity is not None:
        if payload.capacity < slot["booked_count"]:
            raise HTTPException(
                status_code=400,
                detail=(
                    f"Cannot set capacity to {payload.capacity}: "
                    f"{slot['booked_count']} bookings already exist for this slot."
                ),
            )
        update_fields["capacity"] = payload.capacity

    if payload.is_open is not None:
        update_fields["is_open"] = payload.is_open

    if not update_fields:
        raise HTTPException(status_code=400, detail="No fields provided to update.")

    update_fields["updated_at"] = utc_now()

    await db.slots.update_one({"_id": oid}, {"$set": update_fields})

    updated = await db.slots.find_one({"_id": oid})
    remaining = max(0, updated["capacity"] - updated["booked_count"])
    return {
        "id": str(updated["_id"]),
        "date": updated["date"],
        "time_slot": updated["time_slot"],
        "capacity": updated["capacity"],
        "booked_count": updated["booked_count"],
        "remaining": remaining,
        "is_open": updated["is_open"],
        "status": compute_status(updated["capacity"], updated["booked_count"], updated["is_open"]),
    }
