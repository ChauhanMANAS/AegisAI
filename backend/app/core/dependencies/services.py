from fastapi import Depends

from app.core.dependencies.repositories import get_user_repository
from app.modules.identity.services.auth_service import AuthService

def get_auth_service(
    repo = Depends(get_user_repository),
) -> AuthService:
    return AuthService(repo)