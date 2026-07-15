from fastapi import HTTPException, status

from app.modules.identity.models.user import User
from app.modules.portfolio.models.portfolio import Portfolio
from app.modules.portfolio.repositories.portfolio_repository import (
    PortfolioRepository,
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


class PortfolioService:
    """
    Portfolio business logic.
    """

    def __init__(
        self,
        repository: PortfolioRepository,
    ):
        self.repository = repository

    async def create_portfolio(
        self,
        request: CreatePortfolioRequest,
        current_user: User,
    ) -> PortfolioResponse:
        """
        Create a new portfolio.
        """

        is_default = not await self.repository.has_portfolios(
            str(current_user.id)
        )

        portfolio = Portfolio(
            owner_id=str(current_user.id),
            name=request.name,
            description=request.description,
            base_currency=request.base_currency.upper(),
            is_default=is_default,
        )

        created = await self.repository.create(portfolio)

        return PortfolioResponse.from_model(created)

    async def list_portfolios(
        self,
        current_user: User,
    ) -> list[PortfolioResponse]:
        """
        Return all portfolios for the authenticated user.
        """

        portfolios = await self.repository.find_by_owner(
            str(current_user.id)
        )

        return [
            PortfolioResponse.from_model(portfolio)
            for portfolio in portfolios
        ]

    async def get_portfolio(
        self,
        portfolio_id: str,
        current_user: User,
    ) -> PortfolioResponse:
        """
        Return a single portfolio belonging to the authenticated user.
        """

        portfolio = await self.repository.find_by_id_and_owner(
            portfolio_id,
            str(current_user.id),
        )

        if portfolio is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Portfolio not found.",
            )

        return PortfolioResponse.from_model(portfolio)

    async def update_portfolio(
        self,
        portfolio_id: str,
        request: UpdatePortfolioRequest,
        current_user: User,
    ) -> PortfolioResponse:
        """
        Update a portfolio.
        """

        portfolio = await self.repository.find_by_id_and_owner(
            portfolio_id,
            str(current_user.id),
        )

        if portfolio is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Portfolio not found.",
            )

        update_data = request.model_dump(exclude_none=True)

        if "base_currency" in update_data:
            update_data["base_currency"] = (
                update_data["base_currency"].upper()
            )

        updated = await self.repository.update(
            portfolio_id,
            update_data,
        )

        if updated is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Portfolio not found.",
            )

        return PortfolioResponse.from_model(updated)

    async def delete_portfolio(
        self,
        portfolio_id: str,
        current_user: User,
    ) -> None:
        """
        Delete a portfolio.
        """

        portfolio = await self.repository.find_by_id_and_owner(
            portfolio_id,
            str(current_user.id),
        )

        if portfolio is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Portfolio not found.",
            )

        await self.repository.delete(portfolio_id)