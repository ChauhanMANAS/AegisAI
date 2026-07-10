from enum import Enum 

class UserRole(str, Enum):
    """
    Supported user roles.
    """

    ADMIN = "admin"
    ANALYST = "analyst"
    INVESTOR = "investor"


class UserStatus(str, Enum):
    """
    Account lifecycle states.
    """

    ACTIVE = "active"
    INACTIVE = "inactive"
    SUSPENDED = "suspended"
    PENDING_VERIFICATION = "pending_verification"