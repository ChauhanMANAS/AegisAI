from fastapi import HTTPException, status

from app.modules.identity.models.user import User
from app.modules.portfolio.models.holding import Holding
from app.modules.portfolio.repositories.holding_repository import (
    HoldingRepository,
)
from app.modules.portfolio.repositories.portfolio_repository import (
    PortfolioRepository,
)
from app.modules.portfolio.schemas.create_holding_request import (
    CreateHoldingRequest,
)
from app.modules.portfolio.schemas.holding_response import (
    HoldingResponse,
)


class HoldingService:
    """
    Business logic for holdings.
    """

    def __init__(
        self,
        holding_repository: HoldingRepository,
        portfolio_repository: PortfolioRepository,
    ):
        self.holding_repository = holding_repository
        self.portfolio_repository = portfolio_repository

    async def create_holding(
        self,
        request: CreateHoldingRequest,
        current_user: User,
    ) -> HoldingResponse:

        portfolio = await self.portfolio_repository.find_by_id_and_owner(
            request.portfolio_id,
            str(current_user.id),
        )

        if portfolio is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Portfolio not found.",
            )

        holding = Holding(
            portfolio_id=request.portfolio_id,
            ticker=request.ticker.upper(),
            asset_name=request.asset_name,
            asset_type=request.asset_type,
            quantity=request.quantity,
            average_price=request.average_price,
            currency=request.currency.upper(),
            notes=request.notes,
        )

        created = await self.holding_repository.create(
            holding
        )

        return HoldingResponse.from_model(created)

    async def list_holdings(
        self,
        portfolio_id: str,
        current_user: User,
    ) -> list[HoldingResponse]:

        portfolio = await self.portfolio_repository.find_by_id_and_owner(
            portfolio_id,
            str(current_user.id),
        )

        if portfolio is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Portfolio not found.",
            )

        holdings = await self.holding_repository.find_by_portfolio(
            portfolio_id
        )

        return [
            HoldingResponse.from_model(holding)
            for holding in holdings
        ]