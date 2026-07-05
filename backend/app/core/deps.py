"""
app/core/deps.py

FastAPI dependencies — primarily the `get_current_admin` dependency
used to protect every /admin/* route except /admin/login.

Usage in a router:

    from app.core.deps import get_current_admin

    @router.get("/admin/dashboard")
    async def dashboard(admin: dict = Depends(get_current_admin)):
        ...
"""

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from app.core.security import decode_access_token
from app.core.database import get_db

# tokenUrl is just used for OpenAPI docs ("Authorize" button) — the actual
# login endpoint is POST /admin/login (see routers/admin_auth.py)
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/admin/login", auto_error=False)


async def get_current_admin(token: str = Depends(oauth2_scheme)) -> dict:
    """
    Decodes the bearer token and verifies the admin user still exists.
    Raises 401 if the token is missing, invalid, expired, or the user
    was deleted after the token was issued.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate admin credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    if token is None:
        raise credentials_exception

    payload = decode_access_token(token)
    if payload is None:
        raise credentials_exception

    username: str | None = payload.get("sub")
    if username is None:
        raise credentials_exception

    db = get_db()
    admin_user = await db.admin_users.find_one({"username": username})
    if admin_user is None:
        raise credentials_exception

    return {"username": username}
