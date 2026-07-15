from app.modules.portfolio.models.holding import Holding
from app.shared.database.base_repository import BaseRepository


class HoldingRepository(BaseRepository[Holding]):

    collection_name = "holdings"

    model = Holding

    async def find_by_portfolio(
        self,
        portfolio_id: str,
    ) -> list[Holding]:

        cursor = self.collection.find(
            {
                "portfolio_id": portfolio_id
            }
        )

        documents = await cursor.to_list(length=None)

        return [
            self.model.model_validate(document)
            for document in documents
        ]