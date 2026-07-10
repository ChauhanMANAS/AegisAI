from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.core.database.manager import database_manager
from app.core.logging import logger

from app.modules.identity.repositories.user_repository import UserRepository


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Handles application startup and shutdown events.
    """

    logger.info("🚀 Starting AegisAI Backend...")

    await database_manager.connect()

    user_repository = UserRepository()

    await user_repository.create_indexes()

    yield

    await database_manager.disconnect()

    logger.info("Shutting down AegisAI Backend...")