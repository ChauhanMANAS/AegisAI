from app.shared.models.base_document import BaseDocument


class Holding(BaseDocument):
    """
    Represents a position in a portfolio.
    """

    portfolio_id: str

    ticker: str

    asset_name: str

    asset_type: str

    quantity: float

    average_price: float

    currency: str = "USD"

    notes: str | None = None