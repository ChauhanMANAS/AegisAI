class UserAlreadyExists(Exception):
    """
    Raised when a user already exists.
    """

    pass


class InvalidCredentials(Exception):
    """
    Raised when credentials are invalid.
    """

    pass


class UserNotFound(Exception):
    """
    Raised when user is not found.
    """

    pass