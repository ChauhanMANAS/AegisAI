from pydantic import BaseModel, Field


class UpdatePortfolioRequest(BaseModel):
    """
    Request schema for updating a portfolio
    """

    name: str | None = Field(
        default=None,
        min_length=2,
        max_length=100,
    )
    
    description: str | None = Field(
        deaful=None,
        max_length=500,
    )

    base_currency: str | None = Field(
        default=None,
        min_length=3,
        max_length=3,
    )