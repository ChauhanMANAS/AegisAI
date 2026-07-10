from typing import Any

from app.shared.schemas.api_response import ApiResponse


def success_response(
        message: str,
        data: Any = None,
        meta: dict | None = None,
    ) -> ApiResponse:

    """
    Build a standardized success response.
    """

    return ApiResponse(
        success=True,
        message=message,
        data=data,
        meta=meta
    )