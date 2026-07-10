from fastapi import Request
from fastapi.responses import JSONResponse

from app.shared.exceptions.application import ApplicationException
from app.shared.schemas.api_error import ErrorDetail, ErrorResponse


async def application_exception_handler(
    request: Request,
    exc: ApplicationException,
):
    """
    Handles all ApplicationException instances.
    """

    response = ErrorResponse(
        message=exc.message,
        errors=[
            ErrorDetail(
                code=exc.code,
                detail=exc.message,
            )
        ],
    )

    return JSONResponse(
        status_code=exc.status_code,
        content=response.model_dump(),
    )