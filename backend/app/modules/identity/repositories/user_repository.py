from pymongo import ASCENDING

from app.core.database.manager import database_manager
from app.modules.identity.models.user import User
from app.shared.database.base_repository import BaseRepository


class UserRepository(BaseRepository[User]):

    COLLECTION_NAME = "users"

    def __init__(self):
        super().__init__(
            collection=database_manager.get_collection(
                self.COLLECTION_NAME
            ),
            model=User,
        )

    async def create_indexes(self):

        await self.collection.create_index(
            [("email", ASCENDING)],
            unique=True,
        )

    async def find_by_email(
        self,
        email: str,
    ) -> User | None:

        return await self.find_one(
            {
                "email": email.lower(),
            }
        )