"""
JWT Service

Responsibilities:
- Create Access Tokens
- Create Refresh Tokens
- Decode JWT Tokens
- Verify JWT Tokens
"""

from datetime import datetime, timedelta, timezone
from typing import Any

from jose import JWTError, jwt

from app.core.config import settings


class JWTService:
    """
    Handles JWT token generation and verification.
    """

    ALGORITHM = "HS256"
    REFRESH_TOKEN_EXPIRE_DAYS = 7

    def create_access_token(
        self,
        user_id: str,
        email: str,
        role: str,
    ) -> str:
        """
        Create an access token.
        """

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
        """
        Create a refresh token.
        """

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

    def decode_token(
        self,
        token: str,
    ) -> dict[str, Any]:
        """
        Decode a JWT token.
        """

        return jwt.decode(
            token,
            settings.secret_key,
            algorithms=[self.ALGORITHM],
        )

    def verify_token(
        self,
        token: str,
    ) -> dict[str, Any] | None:
        """
        Verify a JWT token.
        """

        try:
            return self.decode_token(token)
        except JWTError:
            return None