"""
migrate_slots.py

One-time cleanup script: deletes the OLD 2-hour slot documents
("9:00 AM – 11:00 AM", "11:00 AM – 1:00 PM", etc.) from the `slots`
collection so only the new 1-hour slots remain.

Any bookings that already reference an old 2-hour time_slot string are
left untouched (so existing customer bookings still show correctly in
the admin panel) — this only cleans up the slots collection itself.

HOW TO RUN:
    1. Place this file in backend/ (same folder as your .env)
    2. cd backend
    3. python migrate_slots.py
"""

import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI")
MONGODB_DB_NAME = os.getenv("MONGODB_DB_NAME", "aadhira_mobiles")

OLD_TIME_SLOTS = [
    "9:00 AM – 11:00 AM",
    "11:00 AM – 1:00 PM",
    "1:00 PM – 3:00 PM",
    "3:00 PM – 5:00 PM",
    "5:00 PM – 7:00 PM",
]


async def main():
    if not MONGODB_URI:
        print("ERROR: MONGODB_URI not found. Run this from the backend/ folder.")
        return

    client = AsyncIOMotorClient(MONGODB_URI)
    db = client[MONGODB_DB_NAME]

    result = await db.slots.delete_many({"time_slot": {"$in": OLD_TIME_SLOTS}})
    print(f"Deleted {result.deleted_count} old 2-hour slot document(s).")

    # New 1-hour slots will be auto-created the next time each date is
    # queried (via ensure_slots_for_date), so no need to insert them here.

    remaining = await db.slots.count_documents({})
    print(f"Remaining slot documents in collection: {remaining}")

    client.close()


if __name__ == "__main__":
    asyncio.run(main())