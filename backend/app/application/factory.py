from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.constants import (
    API_TITLE,
    API_DESCRIPTION,
    API_VERSION,
)
from app.core.logging import setup_logging
from app.application.lifespan import lifespan
from app.api.v1.router import api_router

from app.shared.exceptions.application import ApplicationException
from app.shared.exceptions.handlers import application_exception_handler
from app.application.middleware import request_logging_middleware


def create_app() -> FastAPI:
    """
    Application Factory.
    """

    setup_logging()

    app = FastAPI(
        title=API_TITLE,
        description=API_DESCRIPTION,
        version=API_VERSION,
        debug=settings.debug,
        lifespan=lifespan,
    )

    # ----------------------------
    # CORS
    # ----------------------------
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:8080",
            "http://127.0.0.1:8080",
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # ----------------------------
    # Middleware
    # ----------------------------
    app.middleware("http")(request_logging_middleware)

    # ----------------------------
    # Exception Handlers
    # ----------------------------
    app.add_exception_handler(
        ApplicationException,
        application_exception_handler,
    )

    # ----------------------------
    # Routes
    # ----------------------------
    app.include_router(
        api_router,
        prefix=settings.api_v1_prefix,
    )

    return app