from datetime import datetime

from pydantic import BaseModel

from app.modules.portfolio.models.portfolio import Portfolio


class PortfolioResponse(BaseModel):
    """
    Response returned for portfolio endpoints.
    """

    id: str

    owner_id: str

    name: str

    description: str | None

    base_currency: str

    is_default: bool

    created_at: datetime

    updated_at: datetime

    @classmethod
    def from_model(
        cls,
        portfolio: Portfolio,
    ) -> "PortfolioResponse":

        return cls(
            id=str(portfolio.id),
            owner_id=portfolio.owner_id,
            name=portfolio.name,
            description=portfolio.description,
            base_currency=portfolio.base_currency,
            is_default=portfolio.is_default,
            created_at=portfolio.created_at,
            updated_at=portfolio.updated_at,
        )