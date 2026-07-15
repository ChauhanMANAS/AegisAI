from app.modules.ai.services.ai_service import AIService

from app.modules.portfolio.repositories.portfolio_repository import (
    PortfolioRepository,
)
from app.modules.portfolio.repositories.holding_repository import (
    HoldingRepository,
)


def get_ai_service():

    return AIService(
        portfolio_repository=PortfolioRepository(),
        holding_repository=HoldingRepository(),
    )