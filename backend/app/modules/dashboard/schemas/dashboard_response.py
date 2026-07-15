from pydantic import BaseModel

from app.modules.portfolio.schemas.holding_response import HoldingResponse


class DashboardResponse(BaseModel):

    total_portfolios: int

    total_holdings: int

    total_invested: float

    largest_holding: str | None

    top_asset_type: str | None

    recent_holdings: list[HoldingResponse]