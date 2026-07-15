from datetime import datetime

from pydantic import BaseModel

from app.modules.portfolio.models.holding import Holding


class HoldingResponse(BaseModel):

    id: str

    portfolio_id: str

    ticker: str

    asset_name: str

    asset_type: str

    quantity: float

    average_price: float

    currency: str

    notes: str | None

    created_at: datetime

    updated_at: datetime

    @classmethod
    def from_model(
        cls,
        holding: Holding,
    ) -> "HoldingResponse":

        return cls(
            id=str(holding.id),
            portfolio_id=holding.portfolio_id,
            ticker=holding.ticker,
            asset_name=holding.asset_name,
            asset_type=holding.asset_type,
            quantity=holding.quantity,
            average_price=holding.average_price,
            currency=holding.currency,
            notes=holding.notes,
            created_at=holding.created_at,
            updated_at=holding.updated_at,
        )