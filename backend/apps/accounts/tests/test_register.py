# apps/accounts/tests/test_register.py

import pytest
from rest_framework.test import APIClient


@pytest.mark.django_db
def test_user_can_register_successfully():
    client = APIClient()

    payload = {
        "email": "john@example.com",
        "password": "Password@123",
        "first_name": "John",
        "last_name": "Snow",
    }

    response = client.post("/api/auth/register/", payload, format="json")

    assert response.status_code == 201