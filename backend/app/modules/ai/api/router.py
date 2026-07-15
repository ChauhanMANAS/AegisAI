from fastapi import APIRouter, Depends

from app.modules.identity.dependencies import get_current_active_user
from app.modules.identity.models.user import User

from app.modules.ai.dependencies import get_ai_service
from app.modules.ai.schemas.analysis_response import (
    PortfolioAnalysisResponse,
)
from app.modules.ai.services.ai_service import AIService

router = APIRouter(
    prefix="/ai",
    tags=["AI"],
)


@router.post(
    "/analyze",
    response_model=PortfolioAnalysisResponse,
)
async def analyze_portfolio(
    current_user: User = Depends(get_current_active_user),
    service: AIService = Depends(get_ai_service),
):
    return await service.analyze_portfolio(current_user)