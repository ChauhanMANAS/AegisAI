from pydantic import BaseModel, Field


class CreatePortfolioRequest(BaseModel):

    """
    Request chsema fro crating a portfolio.
    """

    name: str = Field(
        ...,
        min_length =2,
        max_length=100,
    )

    description: str | None = Field(
        default=None,
        max_length=500,
    )

    base_currency: str = Field(
        deafult="USD",
        min_length=3,
        max_length=3,
    )

    