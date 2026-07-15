from app.modules.portfolio.models.portfolio import Portfolio
from app.shared.database.base_repository import BaseRepository


class PortfolioRepository(BaseRepository[Portfolio]):
    """
    Repository for portfolio persistence.
    """

    collection_name = "portfolios"
    model = Portfolio

    async def find_by_owner(
        self,
        owner_id: str,
    ) -> list[Portfolio]:
        """
        Return all portfolios owned by a user.
        """

        cursor = self.collection.find(
            {
                "owner_id": owner_id,
            }
        )

        documents = await cursor.to_list(length=None)

        return [
            self.model.model_validate(document)
            for document in documents
        ]

    async def has_portfolios(
        self,
        owner_id: str,
    ) -> bool:
        """
        Check whether the user already owns portfolios.
        """

        count = await self.collection.count_documents(
            {
                "owner_id": owner_id,
            }
        )

        return count > 0
    
    async def find_by_id_and_owner(
            self,
            portfolio_id: str,
            owner_id: str,
    ) -> Portfolio | None:
        """
        Find a portfolio by id that belongs to a specific user.
        """

        portfolio = await self.find_by_id(portfolio_id)

        if portfolio is None:
            return None
        
        if portfolio.owner_id != owner_id:
            return None
        
        return portfolio