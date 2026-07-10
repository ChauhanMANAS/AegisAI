"""
JWT Service

Responsibilities:
- Generate Access Tokens
- Generate Refresh Tokens
- Decode JWT Tokens
- Verify JWT Tokens
"""

from datetime import datetime, timedelta, timezone
from typing import Any

from jose import JWTError, jwt

from app.core.config import settings


class JWTService:
    """
    Service responsible for JWT token operations.
    """

    ALGORITHM = "HS256"

    def create_access_token(
        self,
        subject: str,
        expires_delta: timedelta | None = None,
    ) -> str:
        """
        Create an access token.
        """

        if expires_delta:
            expire = datetime.now(timezone.utc) + expires_delta
        else:
            expire = datetime.now(timezone.utc) + timedelta(
                minutes=settings.access_token_expire_minutes
            )

        payload = {
            "sub": subject,
            "exp": expire,
            "type": "access",
        }

        return jwt.encode(
            payload,
            settings.secret_key,
            algorithm=self.ALGORITHM,
        )

    def create_refresh_token(
        self,
        subject: str,
    ) -> str:
        """
        Create a refresh token.
        """

        expire = datetime.now(timezone.utc) + timedelta(days=7)

        payload = {
            "sub": subject,
            "exp": expire,
            "type": "refresh",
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