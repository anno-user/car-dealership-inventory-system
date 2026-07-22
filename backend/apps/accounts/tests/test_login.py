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

@pytest.mark.django_db
def test_login_fails_with_wrong_password():
    User.objects.create_user(
        username="john@example.com",
        email="john@example.com",
        password="Password@123",
    )

    client = APIClient()

    response = client.post(
        "/api/auth/login/",
        {
            "email": "john@example.com",
            "password": "WrongPassword",
        },
        format="json",
    )

    assert response.status_code == 400

@pytest.mark.django_db
def test_login_fails_when_user_does_not_exist():
    client = APIClient()

    response = client.post(
        "/api/auth/login/",
        {
            "email": "unknown@example.com",
            "password": "Password@123",
        },
        format="json",
    )

    assert response.status_code == 400