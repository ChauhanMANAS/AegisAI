from pydantic import BaseModel
from bson import ObjectId

class BaseResponse(BaseModel):
    success: bool = True
    message: str


    async def update(
            self,
            document_id: str,
            update_data: dict,
    ) -> T | None:
        """
        Update a document and return the updated model.
        """
        
        await self.collection.update_one(
            {"_id": ObjectId(document_id)},
            {"$set": update_data},
        )

        updated = await self.collection.find_one(
            {"_id": ObjectId(document_id)}
        )

        if updated is None:
            return None
        
        return self.model.model_validate(updated)