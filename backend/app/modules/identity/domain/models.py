from datetime import datetime

from pydantic import BaseModel, EmailStr, Field

from app.modules.identity.domain.enums import (
    UserRole,
    UserStatus,
)


class User(BaseModel):
    """
    Domain model representing a platform user.
    """

    id: str | None = None

    email: EmailStr

    full_name: str = Field(min_length=2, max_length=100)

    password_hash: str

    role: UserRole = UserRole.INVESTOR

    status: UserStatus = UserStatus.PENDING_VERIFICATION

    last_login: datetime | None = None

    created_at: datetime

    updated_at: datetime