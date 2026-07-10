from pymongo import ASCENDING

from app.modules.identity.models.user import User
from app.shared.database.base_repository import BaseRepository


class UserRepository(BaseRepository[User]):
    """
    Repository for user persistence.
    """

    collection_name = "users"
    model = User

    async def create_indexes(self) -> None:
        """
        Create MongoDB indexes for the users collection.
        """

        await self.collection.create_index(
            [("email", ASCENDING)],
            unique=True,
        )

    async def find_by_email(
        self,
        email: str,
    ) -> User | None:
        """
        Find a user by email address.
        """

        document = await self.collection.find_one(
            {
                "email": email.lower(),
            }
        )

        if document is None:
            return None

        return self.model.model_validate(document)