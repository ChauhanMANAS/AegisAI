from pydantic import BaseModel

class ErrorDetail(BaseModel):
    """
    Represents a single API Error.
    """

    code: str
    detail: str
    field: str | None = None

class ErrorResponse(BaseModel):
    """
    Standard API error response.
    """

    success: bool = False
    message: str
    errors: list[ErrorDetail]

    