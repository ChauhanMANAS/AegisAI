from abc import ABC
from typing import Generic, TypeVar

from bson import ObjectId
from motor.motor_asyncio import AsyncIOMotorCollection
from pydantic import BaseModel

from app.core.database.manager import database_manager

T = TypeVar("T", bound=BaseModel)


class BaseRepository(Generic[T], ABC):
    """
    Base repository providing common CRUD operations.
    """

    collection_name: str
    model: type[T]

    @property
    def collection(self) -> AsyncIOMotorCollection:
        return database_manager.database[self.collection_name]

    async def create(self, model: T) -> T:
        """
        Insert a document.
        """

        document = model.model_dump(
            by_alias=True,
            exclude={"id"},
        )

        result = await self.collection.insert_one(document)

        created = await self.collection.find_one(
            {"_id": result.inserted_id}
        )

        return self.model.model_validate(created)

    async def find_by_id(
        self,
        document_id: str,
    ) -> T | None:
        """
        Find a document by its MongoDB ObjectId.
        """

        if not ObjectId.is_valid(document_id):
            return None

        document = await self.collection.find_one(
            {
                "_id": ObjectId(document_id)
            }
        )

        if document is None:
            return None

        return self.model.model_validate(document)

    async def update(
        self,
        document_id: str,
        update_data: dict,
    ) -> T | None:
        """
        Update a document.
        """

        if not ObjectId.is_valid(document_id):
            return None

        await self.collection.update_one(
            {
                "_id": ObjectId(document_id)
            },
            {
                "$set": update_data
            },
        )

        updated = await self.collection.find_one(
            {
                "_id": ObjectId(document_id)
            }
        )

        if updated is None:
            return None

        return self.model.model_validate(updated)

    async def delete(
        self,
        document_id: str,
    ) -> bool:
        """
        Delete a document.
        """

        if not ObjectId.is_valid(document_id):
            return False

        result = await self.collection.delete_one(
            {
                "_id": ObjectId(document_id)
            }
        )

        return result.deleted_count == 1