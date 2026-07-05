"""
app/services/slot_service.py

All slot-related business logic lives here, so both the public
/booking/slots route and the admin /admin/slots routes share the
exact same rules — no duplicated logic, no drift.

Key invariant maintained by this module:
    booked_count == number of bookings with status NOT IN
                     ("Cancelled",) for that (date, time_slot)

Whenever a booking is created, cancelled, or its status is changed
to/from Cancelled, `recompute_slot_booked_count()` is called to keep
the slots collection in sync with the bookings collection. This makes
the system self-healing even if a count ever drifts.
"""

from datetime import datetime, date as date_cls
from app.core.time_utils import utc_now
from typing import Optional

from bson import ObjectId
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.models.slot import DEFAULT_TIME_SLOTS
from app.models.booking import BookingStatus
from app.core.config import get_settings

settings = get_settings()

# Statuses that count "against" slot capacity.
# Cancelled bookings free up the slot; everything else occupies it.
ACTIVE_STATUSES = [
    BookingStatus.PENDING.value,
    BookingStatus.CONFIRMED.value,
    BookingStatus.IN_PROGRESS.value,
]


def compute_status(capacity: int, booked_count: int, is_open: bool) -> str:
    if not is_open:
        return "Closed"
    if booked_count >= capacity:
        return "Fully Booked"
    return "Open"


async def ensure_slots_for_date(db: AsyncIOMotorDatabase, date_str: str) -> None:
    """
    Lazily create default slot documents for a date if they don't exist yet.
    Idempotent — safe to call on every request that touches a date.
    """
    existing = await db.slots.find({"date": date_str}).to_list(length=None)
    existing_slot_names = {s["time_slot"] for s in existing}

    to_insert = []
    for slot_name in DEFAULT_TIME_SLOTS:
        if slot_name not in existing_slot_names:
            to_insert.append({
                "date": date_str,
                "time_slot": slot_name,
                "capacity": settings.DEFAULT_SLOT_CAPACITY,
                "booked_count": 0,
                "is_open": True,
                "created_at": utc_now(),
                "updated_at": utc_now(),
            })

    if to_insert:
        await db.slots.insert_many(to_insert)


async def get_slots_for_date(
    db: AsyncIOMotorDatabase, date_str: str, only_open: bool = False
) -> list[dict]:
    """
    Returns slot documents for a date, each annotated with `remaining`
    and `status`. Creates default slots first if none exist.
    """
    await ensure_slots_for_date(db, date_str)

    cursor = db.slots.find({"date": date_str}).sort("time_slot", 1)
    slots = await cursor.to_list(length=None)

    out = []
    for s in slots:
        remaining = max(0, s["capacity"] - s["booked_count"])
        status = compute_status(s["capacity"], s["booked_count"], s["is_open"])
        if only_open and status != "Open":
            continue
        out.append({
            "id": str(s["_id"]),
            "date": s["date"],
            "time_slot": s["time_slot"],
            "capacity": s["capacity"],
            "booked_count": s["booked_count"],
            "remaining": remaining,
            "is_open": s["is_open"],
            "status": status,
        })
    return out


async def recompute_slot_booked_count(
    db: AsyncIOMotorDatabase, date_str: str, time_slot: str
) -> None:
    """
    Recounts active bookings for a (date, time_slot) pair directly from
    the bookings collection and writes the authoritative count back to
    the slots collection. This is the single source of truth sync —
    called after every booking create / status change / cancellation.
    """
    count = await db.bookings.count_documents({
        "booking_date": date_str,
        "time_slot": time_slot,
        "status": {"$in": ACTIVE_STATUSES},
    })

    await db.slots.update_one(
        {"date": date_str, "time_slot": time_slot},
        {
            "$set": {
                "booked_count": count,
                "updated_at": utc_now(),
            }
        },
        upsert=False,  # slot should already exist via ensure_slots_for_date
    )


async def can_book_slot(
    db: AsyncIOMotorDatabase, date_str: str, time_slot: str
) -> tuple[bool, str]:
    """
    Returns (allowed, reason). Checks:
      1. Slot exists / is created
      2. Slot is open
      3. Slot has remaining capacity
      4. If date is today, the slot's end time hasn't already passed
    """
    await ensure_slots_for_date(db, date_str)

    slot = await db.slots.find_one({"date": date_str, "time_slot": time_slot})
    if not slot:
        return False, "Invalid time slot."

    if not slot["is_open"]:
        return False, "This slot has been closed by the shop."

    if slot["booked_count"] >= slot["capacity"]:
        return False, "This slot is fully booked."

    # Past-slot check for today's date
    today_str = date_cls.today().isoformat()
    if date_str == today_str and _is_slot_passed(time_slot):
        return False, "This time slot has already passed today."

    if date_str < today_str:
        return False, "Cannot book a slot in the past."

    return True, ""


def _is_slot_passed(slot: str) -> bool:
    """
    slot format: "9:00 AM – 11:00 AM" (en-dash separator, matches frontend)
    Returns True if the slot's END time has already passed today.
    """
    try:
        end_part = slot.split("–")[1].strip()  # "11:00 AM"
        end_time = datetime.strptime(end_part, "%I:%M %p").time()
        now = datetime.now().time()
        return now >= end_time
    except (IndexError, ValueError):
        # If parsing fails, fail safe by NOT blocking the slot
        return False
