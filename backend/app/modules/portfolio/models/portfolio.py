from app.shared.models.base_document import BaseDocument


class Portfolio(BaseDocument):
    """
    Represents an investment portfolio owned by a user.
    """

    owner_id: str

    name: str

    description: str | None = None

    base_currency: str = "USD"

    is_default: bool = False