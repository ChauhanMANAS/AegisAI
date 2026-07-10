from app.modules.identity.services.password_service import PasswordService


def test_password_hashing():
    service = PasswordService()

    password = "MySecurePassword123!"

    hashed = service.hash_password(password)

    assert hashed != password

    assert service.verify_password(password, hashed)