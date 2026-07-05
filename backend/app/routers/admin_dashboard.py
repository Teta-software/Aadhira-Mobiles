"""
app/routers/admin_dashboard.py

GET /admin/dashboard -> summary counts for the dashboard cards.
Protected by get_current_admin.
"""

from datetime import date as date_cls, timedelta

from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.models.booking import BookingStatus

router = APIRouter(prefix="/admin", tags=["Admin Dashboard"])


@router.get("/dashboard")
async def get_dashboard_summary(
    admin: dict = Depends(get_current_admin),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    today_str = date_cls.today().isoformat()
    tomorrow_str = (date_cls.today() + timedelta(days=1)).isoformat()

    # ── Today's bookings (all statuses) ─────────────────────────────────
    todays_bookings = await db.bookings.count_documents({
        "booking_date": today_str
    })

    # ── Upcoming bookings (future dates, not cancelled) ─────────────────
    upcoming_bookings = await db.bookings.count_documents({
        "booking_date": {"$gte": tomorrow_str},
        "status": {"$ne": BookingStatus.CANCELLED.value},
    })

    # ── Totals by status ─────────────────────────────────────────────────
    total_bookings = await db.bookings.count_documents({})
    completed = await db.bookings.count_documents({
        "status": BookingStatus.COMPLETED.value
    })
    cancelled = await db.bookings.count_documents({
        "status": BookingStatus.CANCELLED.value
    })
    pending = await db.bookings.count_documents({
        "status": BookingStatus.PENDING.value
    })
    in_progress = await db.bookings.count_documents({
        "status": BookingStatus.IN_PROGRESS.value
    })

    # ── Slot availability for today ─────────────────────────────────────
    from app.services.slot_service import get_slots_for_date
    todays_slots = await get_slots_for_date(db, today_str)

    available_slots = sum(1 for s in todays_slots if s["status"] == "Open")
    fully_booked_slots = sum(1 for s in todays_slots if s["status"] == "Fully Booked")
    closed_slots = sum(1 for s in todays_slots if s["status"] == "Closed")

    return {
        "todays_bookings": todays_bookings,
        "upcoming_bookings": upcoming_bookings,
        "total_bookings": total_bookings,
        "completed_repairs": completed,
        "cancelled_bookings": cancelled,
        "pending_bookings": pending,
        "in_progress_bookings": in_progress,
        "available_slots_today": available_slots,
        "fully_booked_slots_today": fully_booked_slots,
        "closed_slots_today": closed_slots,
        "todays_slot_detail": todays_slots,
    }
