from motor.motor_asyncio import (
    AsyncIOMotorClient,
    AsyncIOMotorDatabase,
)

from app.core.config import settings
from app.core.database.client import create_client
from app.core.logging import logger
from motor.motor_asyncio import AsyncIOMotorCollection


class DatabaseManager:
    """
    Manages MongoDB lifecycle.
    """

    def __init__(self) -> None:
        self.client: AsyncIOMotorClient | None = None
        self.database: AsyncIOMotorDatabase | None = None

    async def connect(self) -> None:
        logger.info("Connecting to MongoDB...")

        self.client = create_client()

        self.database = self.client[settings.database_name]

        await self.client.admin.command("ping")

        logger.info("MongoDB connected successfully.")

    async def disconnect(self) -> None:
        if self.client:
            self.client.close()
            logger.info("MongoDB connection closed.")

    def get_collection(self, collection_name: str) -> AsyncIOMotorCollection:
        """
        Return a MongoDB collection.
        """
        return self.database[collection_name]


database_manager = DatabaseManager()