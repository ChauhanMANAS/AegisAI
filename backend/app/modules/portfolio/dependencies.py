from app.modules.portfolio.repositories.portfolio_repository import (
    PortfolioRepository,
)
from app.modules.portfolio.repositories.holding_repository import (
    HoldingRepository,
)

from app.modules.portfolio.services.portfolio_service import (
    PortfolioService,
)
from app.modules.portfolio.services.holding_service import (
    HoldingService,
)


def get_portfolio_repository():
    return PortfolioRepository()


def get_holding_repository():
    return HoldingRepository()


def get_portfolio_service():
    return PortfolioService(
        repository=get_portfolio_repository(),
    )


def get_holding_service():
    return HoldingService(
        holding_repository=get_holding_repository(),
        portfolio_repository=get_portfolio_repository(),
    )