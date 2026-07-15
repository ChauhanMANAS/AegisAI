from google import genai

from app.core.config import settings

from app.modules.identity.models.user import User
from app.modules.portfolio.repositories.portfolio_repository import (
    PortfolioRepository,
)
from app.modules.portfolio.repositories.holding_repository import (
    HoldingRepository,
)
from app.modules.ai.schemas.analysis_response import (
    PortfolioAnalysisResponse,
)


class AIService:
    """
    AI Portfolio Analysis Service.

    Attempts to use Gemini first.
    If Gemini is unavailable, returns a locally generated analysis
    so the application always works during demos.
    """

    def __init__(
        self,
        portfolio_repository: PortfolioRepository,
        holding_repository: HoldingRepository,
    ):
        self.client = genai.Client(
            api_key=settings.gemini_api_key
        )

        self.portfolio_repository = portfolio_repository
        self.holding_repository = holding_repository

    async def analyze_portfolio(
        self,
        current_user: User,
    ) -> PortfolioAnalysisResponse:

        portfolios = await self.portfolio_repository.find_by_owner(
            str(current_user.id)
        )

        holdings = []

        for portfolio in portfolios:
            holdings.extend(
                await self.holding_repository.find_by_portfolio(
                    str(portfolio.id)
                )
            )

        if not holdings:
            return PortfolioAnalysisResponse(
                analysis="No holdings found in your portfolio."
            )

        total_invested = sum(
            h.quantity * h.average_price
            for h in holdings
        )

        asset_types = sorted(
            {
                h.asset_type
                for h in holdings
            }
        )

        largest = max(
            holdings,
            key=lambda h: h.quantity * h.average_price,
        )

        prompt = f"""
You are an experienced investment advisor.

Analyze the following investment portfolio.

Return:

1. Overall portfolio summary
2. Diversification analysis
3. Risk assessment
4. Strengths
5. Weaknesses
6. Actionable recommendations

Portfolio Summary

Total Holdings: {len(holdings)}

Total Invested: ${total_invested:,.2f}

Largest Holding:
{largest.ticker}

Holdings
"""

        for h in holdings:
            prompt += f"""

Ticker: {h.ticker}
Asset Name: {h.asset_name}
Asset Type: {h.asset_type}
Quantity: {h.quantity}
Average Price: {h.average_price}
"""

        try:

            response = self.client.models.generate_content(
                model="gemini-3.5-flash",
                contents=prompt,
            )

            if response.text:
                return PortfolioAnalysisResponse(
                    analysis=response.text
                )

        except Exception:
            # Ignore provider failures and return fallback analysis.
            pass

        # -----------------------------
        # Built-in fallback analysis
        # -----------------------------

        diversification = "Good"

        if len(asset_types) == 1:
            diversification = "Poor"
        elif len(asset_types) == 2:
            diversification = "Moderate"

        risk = "Moderate"

        if largest.asset_type.lower() == "crypto":
            risk = "High"

        elif largest.asset_type.lower() == "stock":
            risk = "Moderate"

        analysis = f"""
AegisAI Portfolio Assessment

Portfolio Overview
------------------
• Total Holdings: {len(holdings)}
• Total Invested: ${total_invested:,.2f}
• Largest Holding: {largest.ticker}
• Asset Classes: {", ".join(asset_types)}

Diversification
---------------
{diversification}

Risk Level
----------
{risk}

Strengths
---------
• Portfolio contains {len(holdings)} investment position(s).
• Investment data is well organized.
• Holdings are available for performance monitoring.

Recommendations
---------------
• Consider increasing diversification across multiple sectors.
• Include ETFs or index funds if appropriate.
• Review allocations periodically.
• Maintain a long-term investment strategy.

Note
----
Gemini AI is currently unavailable.
This report was generated using AegisAI's built-in portfolio analysis engine.
"""

        return PortfolioAnalysisResponse(
            analysis=analysis
        )