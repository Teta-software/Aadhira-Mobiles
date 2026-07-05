"""
app/models/admin.py

Pydantic models for the `admin_users` collection and auth payloads.
"""

from datetime import datetime
from pydantic import BaseModel, Field
from app.core.time_utils import utc_now


class AdminUserInDB(BaseModel):
    username: str
    hashed_password: str
    created_at: datetime = Field(default_factory=utc_now)


class AdminLoginRequest(BaseModel):
    username: str
    password: str


class AdminLoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    username: str


class AdminChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str = Field(..., min_length=8)
