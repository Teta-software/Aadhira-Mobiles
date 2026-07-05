"""
app/main.py

Main FastAPI application. Wires together:
  - MongoDB connection lifecycle (startup/shutdown)
  - CORS
  - All routers (public booking + admin)
  - Static serving of the built React admin/customer SPA (optional,
    see note at the bottom)

Run locally with:
    uvicorn app.main:app --reload

Render start command (see render.yaml):
    uvicorn app.main:app --host 0.0.0.0 --port $PORT
"""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.core.database import connect_to_mongo, close_mongo_connection, get_db
from app.core.security import hash_password

from app.routers import admin_auth, admin_dashboard, admin_bookings, admin_slots, booking

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # ── Startup ──────────────────────────────────────────────────────────
    await connect_to_mongo()
    await _seed_admin_user_if_missing()
    yield
    # ── Shutdown ─────────────────────────────────────────────────────────
    await close_mongo_connection()


async def _seed_admin_user_if_missing() -> None:
    """
    On first-ever startup (empty admin_users collection), creates a
    bootstrap admin from env vars so you can log in immediately after
    deploying. CHANGE THIS PASSWORD via /admin/change-password right
    after your first login.
    """
    db = get_db()
    existing = await db.admin_users.find_one({})
    if existing is None:
        await db.admin_users.insert_one({
            "username": settings.ADMIN_BOOTSTRAP_USERNAME,
            "hashed_password": hash_password(settings.ADMIN_BOOTSTRAP_PASSWORD),
        })
        print(
            f"⚠️  Bootstrap admin created — username: "
            f"'{settings.ADMIN_BOOTSTRAP_USERNAME}'. "
            f"CHANGE THE PASSWORD IMMEDIATELY after first login."
        )


app = FastAPI(
    title="The Aadhira Mobiles — Booking & Admin API",
    description="Public booking API + secure admin panel API, sharing one MongoDB Atlas database.",
    version="1.0.0",
    lifespan=lifespan,
)

# ── CORS ─────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ──────────────────────────────────────────────────────────────────
app.include_router(booking.router)          # /booking, /booking/slots  (public)
app.include_router(admin_auth.router)        # /admin/login, /admin/logout
app.include_router(admin_dashboard.router)   # /admin/dashboard
app.include_router(admin_bookings.router)    # /admin/bookings...
app.include_router(admin_slots.router)       # /admin/slots...


@app.get("/health")
async def health_check():
    """Used by Render's health check / uptime monitors."""
    return {"status": "ok"}


@app.get("/")
async def root():
    return {
        "message": "The Aadhira Mobiles API is running.",
        "docs": "/docs",
    }

# ─────────────────────────────────────────────────────────────────────────────
# NOTE on serving the React admin panel from this same FastAPI app:
#
# You asked for the admin panel to be hosted within the same FastAPI app
# at /admin (not a separate project). The cleanest production setup is:
#
#   1. Build your React admin app (Vite: `npm run build`) -> produces
#      a `dist/` folder of static files.
#   2. Copy that `dist/` folder into this backend repo, e.g. at
#      `app/static_admin/`.
#   3. Uncomment the block below to mount it.
#
# This keeps ONE Render service serving both the JSON API (/admin/*,
# /booking/*) and the admin UI's static files, exactly as requested.
# Your customer-facing React site can remain deployed separately (e.g.
# on Vercel/Netlify) and simply calls this API's public /booking
# endpoints via fetch — no change needed to its hosting.
# ─────────────────────────────────────────────────────────────────────────────

# from fastapi.staticfiles import StaticFiles
# app.mount("/admin-ui", StaticFiles(directory="app/static_admin", html=True), name="admin_ui")
