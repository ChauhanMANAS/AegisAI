"""
Authentication Service
"""

from app.modules.identity.exceptions import UserAlreadyExists
from app.modules.identity.models.user import User
from app.modules.identity.repositories.user_repository import UserRepository
from app.modules.identity.schemas.register_request import RegisterRequest
from app.modules.identity.schemas.user_response import UserResponse
from app.modules.identity.services.jwt_service import JWTService
from app.modules.identity.services.password_service import PasswordService


class AuthService:
    """
    Authentication business logic.
    """

    def __init__(
        self,
        repository: UserRepository,
        password_service: PasswordService,
        jwt_service: JWTService,
    ):
        self.repository = repository
        self.password_service = password_service
        self.jwt_service = jwt_service

    async def register(
        self,
        request: RegisterRequest,
    ) -> UserResponse:

        existing_user = await self.repository.find_by_email(
            request.email
        )

        if existing_user:
            raise UserAlreadyExists(
                "A user with this email already exists."
            )

        user = User(
            first_name=request.first_name,
            last_name=request.last_name,
            email=request.email.lower(),
            hashed_password=self.password_service.hash_password(
                request.password
            ),
        )

        created_user = await self.repository.create(user)

        return UserResponse(
            id=str(created_user.id),
            first_name=created_user.first_name,
            last_name=created_user.last_name,
            email=created_user.email,
            role=created_user.role,
            is_active=created_user.is_active,
            is_verified=created_user.is_verified,
            created_at=created_user.created_at,
        )
    