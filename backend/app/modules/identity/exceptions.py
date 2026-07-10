from fastapi import status

from app.shared.exceptions.application import ApplicationException


class UserAlreadyExists(ApplicationException):
    """
    Raised when a user with the given email already exists.
    """

    def __init__(self):
        super().__init__(
            message="A user with this email already exists.",
            code="USER_ALREADY_EXISTS",
            status_code=status.HTTP_409_CONFLICT,
        )


class InvalidCredentials(ApplicationException):
    """
    Raised when login credentials are invalid.
    """

    def __init__(self):
        super().__init__(
            message="Invalid email or password.",
            code="INVALID_CREDENTIALS",
            status_code=status.HTTP_401_UNAUTHORIZED,
        )


class UserNotFound(ApplicationException):
    """
    Raised when a user cannot be found.
    """

    def __init__(self):
        super().__init__(
            message="User not found.",
            code="USER_NOT_FOUND",
            status_code=status.HTTP_404_NOT_FOUND,
        )