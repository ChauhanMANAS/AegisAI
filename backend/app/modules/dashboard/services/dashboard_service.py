from collections import Counter

from app.modules.identity.models.user import User

from app.modules.portfolio.repositories.portfolio_repository import (
    PortfolioRepository,
)

from app.modules.portfolio.repositories.holding_repository import (
    HoldingRepository,
)

from app.modules.dashboard.schemas.dashboard_response import (
    DashboardResponse,
)

from app.modules.portfolio.schemas.holding_response import (
    HoldingResponse,
)


class DashboardService:

    def __init__(
        self,
        portfolio_repository: PortfolioRepository,
        holding_repository: HoldingRepository,
    ):
        self.portfolio_repository = portfolio_repository
        self.holding_repository = holding_repository

    async def get_dashboard(
        self,
        current_user: User,
    ) -> DashboardResponse:

        portfolios = await self.portfolio_repository.find_by_owner(
            str(current_user.id)
        )

        holdings = []

        for portfolio in portfolios:
            holdings.extend(
                await self.holding_repository.find_by_portfolio(
                    str(portfolio.id)
                )
            )

        total_invested = sum(
            h.quantity * h.average_price
            for h in holdings
        )

        largest = None

        if holdings:
            largest = max(
                holdings,
                key=lambda h: h.quantity * h.average_price,
            )

        asset_counter = Counter(
            h.asset_type
            for h in holdings
        )

        top_asset_type = None

        if asset_counter:
            top_asset_type = asset_counter.most_common(1)[0][0]

        recent = sorted(
            holdings,
            key=lambda h: h.created_at,
            reverse=True,
        )[:5]

        return DashboardResponse(
            total_portfolios=len(portfolios),
            total_holdings=len(holdings),
            total_invested=round(total_invested, 2),
            largest_holding=largest.ticker if largest else None,
            top_asset_type=top_asset_type,
            recent_holdings=[
                HoldingResponse.from_model(h)
                for h in recent
            ],
        )