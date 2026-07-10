from app.shared.models.base_document import BaseDocument


def test_base_document():
    document = BaseDocument()

    assert document.created_at is not None
    assert document.updated_at is not None