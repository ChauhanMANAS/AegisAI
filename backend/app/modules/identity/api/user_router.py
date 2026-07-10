from fastapi import APIRouter, Depends

from app.modules.identity.dependencies import get_current_active_user
from app.modules.identity.models.user import User
from app.modules.identity.schemas.user_response import UserResponse

router = APIRouter(
    prefix="/users",
    tags=["Users"],
)


@router.get(
    "/me",
    response_model=UserResponse,
)
async def get_current_user_profile(
    current_user: User = Depends(get_current_active_user),
):
    """
    Return the currently authenticated user's profile.
    """
    return UserResponse.from_user(current_user)