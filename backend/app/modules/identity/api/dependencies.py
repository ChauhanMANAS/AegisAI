from fastapi import Depends

from app.modules.identity.repositories.user_repository import UserRepository
from app.modules.identity.services.auth_service import AuthService
from app.modules.identity.services.jwt_service import JWTService
from app.modules.identity.services.password_service import PasswordService


def get_user_repository() -> UserRepository:
    return UserRepository()


def get_password_service() -> PasswordService:
    return PasswordService()


def get_jwt_service() -> JWTService:
    return JWTService()


def get_auth_service(
    repository: UserRepository = Depends(get_user_repository),
    password_service: PasswordService = Depends(get_password_service),
    jwt_service: JWTService = Depends(get_jwt_service),
) -> AuthService:
    return AuthService(
        repository,
        password_service,
        jwt_service,
    )