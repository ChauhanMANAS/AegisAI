from app.modules.dashboard.services.dashboard_service import (
    DashboardService,
)

from app.modules.portfolio.repositories.portfolio_repository import (
    PortfolioRepository,
)

from app.modules.portfolio.repositories.holding_repository import (
    HoldingRepository,
)


def get_dashboard_service():

    return DashboardService(
        portfolio_repository=PortfolioRepository(),
        holding_repository=HoldingRepository(),
    )