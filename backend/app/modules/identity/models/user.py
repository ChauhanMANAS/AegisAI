from pydantic import EmailStr, Field

from app.modules.identity.models.role import UserRole
from app.shared.models.base_document import BaseDocument


class User(BaseDocument):
    """
    User domain model.
    """

    first_name: str = Field(..., min_length=2, max_length=50)

    last_name: str = Field(..., min_length=2, max_length=50)

    email: EmailStr

    hashed_password: str

    role: UserRole = UserRole.INVESTOR

    is_active: bool = True

    is_verified: bool = False