from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field

from app.shared.database.mongodb_types import PyObjectId


class BaseDocument(BaseModel):
    """
    Base MongoDB document.
    """

    id: Optional[PyObjectId] = Field(
        default=None,
        alias="_id",
    )

    created_at: datetime = Field(default_factory=datetime.utcnow)

    updated_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )