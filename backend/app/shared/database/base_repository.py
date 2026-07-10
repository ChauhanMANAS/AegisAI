from typing import Generic, TypeVar, Type

from bson import ObjectId
from motor.motor_asyncio import AsyncIOMotorCollection

T = TypeVar("T")


class BaseRepository(Generic[T]):

    def __init__(
        self,
        collection: AsyncIOMotorCollection,
        model: Type[T],
    ):
        self.collection = collection
        self.model = model

    async def create(self, model: T) -> T:
        """
        Insert a document into MongoDB.
        """

        document = model.model_dump(
            by_alias=True,
            exclude={"id"},
        )

        result = await self.collection.insert_one(document)

        created_document = await self.collection.find_one(
            {"_id": result.inserted_id}
        )

        return self.model.model_validate(created_document)
    

    async def find_by_id(self, document_id: str) -> T | None:
        document = await self.collection.find_one(
            {"_id": ObjectId(document_id)})

        if document is None:
            return None

        return self.model.model_validate(document)
    
    async def find_one(self, filters: dict):

        document = await self.collection.find_one(filters)

        if not document:
            return None

        return self.model.model_validate(document)
    
    async def exists(self, filters: dict):

        return (
            await self.collection.count_documents(
                filters,
                limit=1,
            )
            > 0
        )
    
    async def delete(self, document_id: str):

        result = await self.collection.delete_one(
            {"_id": ObjectId(document_id)}
        )

        return result.deleted_count == 1
