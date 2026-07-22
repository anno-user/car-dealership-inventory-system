import pytest
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient

User = get_user_model()


@pytest.mark.django_db
def test_user_can_login_successfully():
    User.objects.create_user(
        username="john@example.com",
        email="john@example.com",
        password="Password@123",
        first_name="John",
        last_name="Snow",
    )

    client = APIClient()

    payload = {
        "email": "john@example.com",
        "password": "Password@123",
    }

    response = client.post(
        "/api/auth/login/",
        payload,
        format="json",
    )

    assert response.status_code == 200