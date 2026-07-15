from pydantic import BaseModel, Field


class CreateHoldingRequest(BaseModel):
    """
    Request schema for creating a holding.
    """

    portfolio_id: str

    ticker: str = Field(..., max_length=20)

    asset_name: str = Field(..., max_length=100)

    asset_type: str = Field(..., max_length=50)

    quantity: float = Field(..., gt=0)

    average_price: float = Field(..., gt=0)

    currency: str = Field(default="USD", min_length=3, max_length=3)

    notes: str | None = None