import time

from fastapi import Request

from app.core.logging import logger


async def request_logging_middleware(request: Request, call_next):
    """
    Logs every incoming HTTP request.
    """

    start_time = time.perf_counter()

    response = await call_next(request)

    process_time = (time.perf_counter() - start_time) * 1000

    logger.info(
        "%s %s | %d | %.2f ms",
        request.method,
        request.url.path,
        response.status_code,
        process_time,
    )

    return response