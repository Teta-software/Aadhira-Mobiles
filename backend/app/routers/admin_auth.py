"""
app/routers/admin_auth.py

POST /admin/login    -> verify credentials, return JWT
POST /admin/logout    -> client-side token discard (stateless JWT; see note below)
POST /admin/change-password -> authenticated password change
"""

from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.core.security import verify_password, create_access_token, hash_password
from app.models.admin import (
    AdminLoginRequest,
    AdminLoginResponse,
    AdminChangePasswordRequest,
)

router = APIRouter(prefix="/admin", tags=["Admin Auth"])


@router.post("/login", response_model=AdminLoginResponse)
async def admin_login(
    payload: AdminLoginRequest,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    admin_user = await db.admin_users.find_one({"username": payload.username})

    # Use a generic error message for both "user not found" and "wrong
    # password" so we don't leak which usernames exist.
    invalid_creds = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid username or password.",
    )

    if not admin_user:
        raise invalid_creds

    if not verify_password(payload.password, admin_user["hashed_password"]):
        raise invalid_creds

    token = create_access_token(data={"sub": admin_user["username"]})

    return AdminLoginResponse(access_token=token, username=admin_user["username"])


@router.post("/logout")
async def admin_logout(admin: dict = Depends(get_current_admin)):
    """
    JWTs are stateless, so there's nothing to invalidate server-side
    without a token blocklist. The frontend should simply delete the
    stored token. This endpoint exists so the frontend has a clean
    REST action to call, and so we can later add a blocklist /
    refresh-token revocation here without changing the frontend.
    """
    return {"message": "Logged out successfully. Please discard your token."}


@router.post("/change-password")
async def change_password(
    payload: AdminChangePasswordRequest,
    admin: dict = Depends(get_current_admin),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    admin_user = await db.admin_users.find_one({"username": admin["username"]})

    if not verify_password(payload.current_password, admin_user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect.",
        )

    new_hash = hash_password(payload.new_password)
    await db.admin_users.update_one(
        {"username": admin["username"]},
        {"$set": {"hashed_password": new_hash}},
    )

    return {"message": "Password updated successfully."}
