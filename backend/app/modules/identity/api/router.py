from fastapi import APIRouter, Depends, status

from app.modules.identity.api.dependencies import get_auth_service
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
    return await service.register(request)