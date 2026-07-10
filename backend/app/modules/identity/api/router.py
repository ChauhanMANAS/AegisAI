from fastapi import APIRouter, Depends, status

from app.modules.identity.api.dependencies import get_auth_service
from app.modules.identity.schemas.login_request import LoginRequest
from app.modules.identity.schemas.login_response import LoginResponse
from app.modules.identity.schemas.register_request import RegisterRequest
from app.modules.identity.schemas.user_response import UserResponse
from app.modules.identity.services.auth_service import AuthService

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
)
async def register(
    request: RegisterRequest,
    service: AuthService = Depends(get_auth_service),
):
    """
    Register a new user.
    """
    return await service.register(request)


@router.post(
    "/login",
    response_model=LoginResponse,
    status_code=status.HTTP_200_OK,
)
async def login(
    request: LoginRequest,
    service: AuthService = Depends(get_auth_service),
):
    """
    Authenticate a user and return JWT tokens.
    """
    return await service.login(request)