from fastapi import APIRouter, Depends, status

from app.modules.identity.dependencies import get_current_active_user
from app.modules.identity.models.user import User

from app.modules.portfolio.dependencies import (
    get_portfolio_service,
)

from app.modules.portfolio.schemas.create_portfolio_request import (
    CreatePortfolioRequest,
)
from app.modules.portfolio.schemas.update_portfolio_request import (
    UpdatePortfolioRequest,
)
from app.modules.portfolio.schemas.portfolio_response import (
    PortfolioResponse,
)
from app.modules.portfolio.services.portfolio_service import (
    PortfolioService,
)

router = APIRouter(
    prefix="/portfolios",
    tags=["Portfolio"],
)


@router.post(
    "",
    response_model=PortfolioResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_portfolio(
    request: CreatePortfolioRequest,
    current_user: User = Depends(get_current_active_user),
    service: PortfolioService = Depends(get_portfolio_service),
):
    return await service.create_portfolio(
        request,
        current_user,
    )


@router.get(
    "",
    response_model=list[PortfolioResponse],
)
async def list_portfolios(
    current_user: User = Depends(get_current_active_user),
    service: PortfolioService = Depends(get_portfolio_service),
):
    return await service.list_portfolios(current_user)


@router.get(
    "/{portfolio_id}",
    response_model=PortfolioResponse,
)
async def get_portfolio(
    portfolio_id: str,
    current_user: User = Depends(get_current_active_user),
    service: PortfolioService = Depends(get_portfolio_service),
):
    return await service.get_portfolio(
        portfolio_id,
        current_user,
    )


@router.put(
    "/{portfolio_id}",
    response_model=PortfolioResponse,
)
async def update_portfolio(
    portfolio_id: str,
    request: UpdatePortfolioRequest,
    current_user: User = Depends(get_current_active_user),
    service: PortfolioService = Depends(get_portfolio_service),
):
    return await service.update_portfolio(
        portfolio_id,
        request,
        current_user,
    )


@router.delete(
    "/{portfolio_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_portfolio(
    portfolio_id: str,
    current_user: User = Depends(get_current_active_user),
    service: PortfolioService = Depends(get_portfolio_service),
):
    await service.delete_portfolio(
        portfolio_id,
        current_user,
    )