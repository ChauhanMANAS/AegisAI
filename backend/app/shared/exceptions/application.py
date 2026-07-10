from fastapi import status

class ApplicationException(Exception):
    """
    Base exception for business errors.
    """
    
    def __init__(
            self,
            message: str,
            code: str = "APPLICATION_ERROR",
            status_code: int = status.HTTP_400_BAD_REQUEST,
    ):
        self.message = message
        self.code = code
        self.status_code = status_code