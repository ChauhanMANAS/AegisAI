from fastapi import Depends

from fastapi.security import HTTPAuthorizationCredentials
from fastapi.security import HTTPBearer

from app.modules.identity.exceptions import (
    InvalidCredentials,
    UserNotFound,
)
from app.modules.identity.models.user import User
from app.modules.identity.repositories.user_repository import UserRepository
from app.modules.identity.services.jwt_service import JWTService

bearer_scheme = HTTPBearer()


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(
        bearer_scheme
    ),
) -> User:
    """
    Return the authenticated user.
    """

    jwt_service = JWTService()

    payload = jwt_service.verify_token(
        credentials.credentials
    )

    if payload is None:
        raise InvalidCredentials()

    if payload.type != "access":
        raise InvalidCredentials()

    repository = UserRepository()

    user = await repository.find_by_id(
        payload.sub
    )

    if user is None:
        raise UserNotFound()

    return user


async def get_current_active_user(
    current_user: User = Depends(
        get_current_user
    ),
) -> User:

    if not current_user.is_active:
        raise InvalidCredentials()

    return current_user