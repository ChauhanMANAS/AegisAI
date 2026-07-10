from motor.motor_asyncio import AsyncIOMotorClient

from app.core.config import settings


def create_client() -> AsyncIOMotorClient:
    """
    Create a MongoDB client.
    """
    return AsyncIOMotorClient(settings.mongodb_uri)