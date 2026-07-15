from fastapi import APIRouter

from app.modules.identity.api.router import router as auth_router
from app.modules.identity.api.user_router import router as user_router
from app.modules.portfolio.api.router import router as portfolio_router
from app.modules.portfolio.api.holding_router import (
    router as holding_router,
)
from app.modules.dashboard.api.router import (
    router as dashboard_router,
)

from app.modules.ai.api.router import router as ai_router

api_router = APIRouter()

api_router.include_router(auth_router)
api_router.include_router(user_router)
api_router.include_router(portfolio_router)
api_router.include_router(holding_router)
api_router.include_router(dashboard_router)
api_router.include_router(ai_router)