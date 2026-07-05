"""
app/core/database.py

Async MongoDB connection using Motor.
A single client is created at app startup and reused for the
lifetime of the process (connection pooling handled by the driver).
"""

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from app.core.config import get_settings

settings = get_settings()

_client: AsyncIOMotorClient | None = None
_db: AsyncIOMotorDatabase | None = None


async def connect_to_mongo() -> None:
    """Call once on FastAPI startup."""
    global _client, _db
    _client = AsyncIOMotorClient(settings.MONGODB_URI)
    _db = _client[settings.MONGODB_DB_NAME]

    # ── Ensure indexes exist (idempotent — safe to run every startup) ──
    await _db.bookings.create_index([("booking_date", 1), ("time_slot", 1)])
    await _db.bookings.create_index([("phone", 1)])
    await _db.bookings.create_index([("status", 1)])
    await _db.bookings.create_index([("created_at", -1)])

    await _db.slots.create_index(
        [("date", 1), ("time_slot", 1)], unique=True
    )

    await _db.admin_users.create_index([("username", 1)], unique=True)

    print("✅ Connected to MongoDB Atlas and indexes ensured.")


async def close_mongo_connection() -> None:
    """Call once on FastAPI shutdown."""
    global _client
    if _client:
        _client.close()
        print("🔌 MongoDB connection closed.")


def get_db() -> AsyncIOMotorDatabase:
    """
    Dependency-injectable accessor for the database.
    Raises if called before connect_to_mongo() has run.
    """
    if _db is None:
        raise RuntimeError(
            "Database not initialized. Did the app startup event run?"
        )
    return _db
