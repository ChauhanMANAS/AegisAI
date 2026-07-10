from datetime import datetime

from pydantic import BaseModel, EmailStr

from app.modules.identity.models.role import UserRole


class UserResponse(BaseModel):
    id: str

    first_name: str

    last_name: str

    email: EmailStr

    role: UserRole

    is_active: bool

    is_verified: bool

    created_at: datetime