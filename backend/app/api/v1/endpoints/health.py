from fastapi import APIRouter

from app.shared.responses.success import success_response

router = APIRouter(
    prefix="/health",
    tags=["Health"],
)


@router.get("")
async def health_check():
    return success_response(
        message="Application is healthy.",
        data={
            "status": "healthy",
            "service": "AegisAI API",
        },
    )