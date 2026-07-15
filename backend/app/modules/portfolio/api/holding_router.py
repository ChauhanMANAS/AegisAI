from fastapi import APIRouter, Depends, status

from app.modules.identity.dependencies import get_current_active_user
from app.modules.identity.models.user import User

from app.modules.portfolio.dependencies import (
    get_holding_service,
)

from app.modules.portfolio.schemas.create_holding_request import (
    CreateHoldingRequest,
)
from app.modules.portfolio.schemas.holding_response import (
    HoldingResponse,
)

from app.modules.portfolio.services.holding_service import (
    HoldingService,
)

router = APIRouter(
    prefix="/holdings",
    tags=["Holdings"],
)


@router.post(
    "",
    response_model=HoldingResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_holding(
    request: CreateHoldingRequest,
    current_user: User = Depends(get_current_active_user),
    service: HoldingService = Depends(get_holding_service),
):
    return await service.create_holding(
        request,
        current_user,
    )


@router.get(
    "/{portfolio_id}",
    response_model=list[HoldingResponse],
)
async def list_holdings(
    portfolio_id: str,
    current_user: User = Depends(get_current_active_user),
    service: HoldingService = Depends(get_holding_service),
):
    return await service.list_holdings(
        portfolio_id,
        current_user,
    )