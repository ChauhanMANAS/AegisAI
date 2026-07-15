from pydantic import BaseModel


class UpdateHoldingRequest(BaseModel):

    quantity: float | None = None

    average_price: float | None = None

    notes: str | None = None