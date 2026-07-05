"""
app/core/config.py

Central configuration loaded from environment variables.
On Render, set these in the dashboard under Environment.
Locally, create a .env file (see .env.example).
"""

from pydantic import ConfigDict
from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    # ── MongoDB ──────────────────────────────────────────────────────────
    MONGODB_URI: str
    MONGODB_DB_NAME: str = "aadhira_mobiles"

    # ── Auth / JWT ───────────────────────────────────────────────────────
    JWT_SECRET_KEY: str
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 12  # 12 hours

    # ── Admin bootstrap (used only to seed the first admin user) ───────
    ADMIN_BOOTSTRAP_USERNAME: str = "admin"
    ADMIN_BOOTSTRAP_PASSWORD: str = "changeme123"  # change immediately after first login

    # ── CORS ─────────────────────────────────────────────────────────────
    # Comma-separated list of allowed origins, e.g.
    # "https://aadhiramobiles.com,https://www.aadhiramobiles.com"
    ALLOWED_ORIGINS: str = "http://localhost:5173,http://localhost:3000"

    # ── Shop config (mirrors frontend config.js, used for slot generation) ──
    DEFAULT_SLOT_CAPACITY: int = 1

    model_config = ConfigDict(env_file=".env", case_sensitive=True)

    @property
    def cors_origins_list(self) -> list[str]:
        return [o.strip() for o in self.ALLOWED_ORIGINS.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
