"""
Authentication Service

Responsibilities:
- Register users
- Authenticate users
- Generate JWT tokens
"""

from app.modules.identity.exceptions import (
    InvalidCredentials,
    UserAlreadyExists,
)
from app.modules.identity.models.user import User
from app.modules.identity.repositories.user_repository import UserRepository
from app.modules.identity.schemas.login_request import LoginRequest
from app.modules.identity.schemas.login_response import LoginResponse
from app.modules.identity.schemas.register_request import RegisterRequest
from app.modules.identity.schemas.user_response import UserResponse
from app.modules.identity.services.jwt_service import JWTService
from app.modules.identity.services.password_service import PasswordService


class AuthService:
    """
    Handles authentication-related business logic.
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
        """
        Register a new user.
        """

        existing_user = await self.repository.find_by_email(
            request.email.lower()
        )

        if existing_user:
            raise UserAlreadyExists()

        user = User(
            first_name=request.first_name,
            last_name=request.last_name,
            email=request.email.lower(),
            hashed_password=self.password_service.hash_password(
                request.password
            ),
        )

        created_user = await self.repository.create(user)

        # return UserResponse(
        #     id=str(created_user.id),
        #     first_name=created_user.first_name,
        #     last_name=created_user.last_name,
        #     email=created_user.email,
        #     role=created_user.role,
        #     is_active=created_user.is_active,
        #     is_verified=created_user.is_verified,
        #     created_at=created_user.created_at,
        # )

        return UserResponse.from_user(created_user)

    async def login(
        self,
        request: LoginRequest,
    ) -> LoginResponse:
        """
        Authenticate a user and generate JWT tokens.
        """

        user = await self.repository.find_by_email(
            request.email.lower()
        )

        if user is None:
            raise InvalidCredentials()

        if not self.password_service.verify_password(
            request.password,
            user.hashed_password,
        ):
            raise InvalidCredentials()

        access_token = self.jwt_service.create_access_token(
            user_id=str(user.id),
            email=user.email,
            role=user.role.value,
        )

        refresh_token = self.jwt_service.create_refresh_token(
            user_id=str(user.id),
        )

        return LoginResponse(
            access_token=access_token,
            refresh_token=refresh_token,
        )