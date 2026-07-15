from fastapi import APIRouter, Depends

from app.modules.identity.dependencies import (
    get_current_active_user,
)

from app.modules.identity.models.user import User

from app.modules.dashboard.dependencies import (
    get_dashboard_service,
)

from app.modules.dashboard.schemas.dashboard_response import (
    DashboardResponse,
)

from app.modules.dashboard.services.dashboard_service import (
    DashboardService,
)

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"],
)


@router.get(
    "",
    response_model=DashboardResponse,
)
async def dashboard(
    current_user: User = Depends(
        get_current_active_user
    ),
    service: DashboardService = Depends(
        get_dashboard_service
    ),
):

    return await service.get_dashboard(
        current_user
    )