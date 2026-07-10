"""
JWT Service
"""

from datetime import datetime, timedelta, timezone

from jose import JWTError, jwt

from app.core.config import settings
from app.modules.identity.schemas.token_payload import TokenPayload


class JWTService:
    """
    Handles JWT creation and validation.
    """

    ALGORITHM = "HS256"
    REFRESH_TOKEN_EXPIRE_DAYS = 7

    def create_access_token(
        self,
        user_id: str,
        email: str,
        role: str,
    ) -> str:

        expire = datetime.now(timezone.utc) + timedelta(
            minutes=settings.access_token_expire_minutes
        )

        payload = {
            "sub": user_id,
            "email": email,
            "role": role,
            "type": "access",
            "exp": expire,
        }

        return jwt.encode(
            payload,
            settings.secret_key,
            algorithm=self.ALGORITHM,
        )

    def create_refresh_token(
        self,
        user_id: str,
    ) -> str:

        expire = datetime.now(timezone.utc) + timedelta(
            days=self.REFRESH_TOKEN_EXPIRE_DAYS
        )

        payload = {
            "sub": user_id,
            "type": "refresh",
            "exp": expire,
        }

        return jwt.encode(
            payload,
            settings.secret_key,
            algorithm=self.ALGORITHM,
        )

    def verify_token(
        self,
        token: str,
    ) -> TokenPayload | None:
        """
        Verify a JWT and return a typed payload.
        """

        try:
            payload = jwt.decode(
                token,
                settings.secret_key,
                algorithms=[self.ALGORITHM],
            )

            return TokenPayload.model_validate(payload)

        except JWTError:
            return None