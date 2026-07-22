# apps/accounts/tests/test_register.py

import pytest
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
User = get_user_model()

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

    assert User.objects.count() == 1


@pytest.mark.django_db
def test_registration_fails_when_email_already_exists():
    User.objects.create_user(
        username="john@example.com",
        email="john@example.com",
        password="Password@123",
    )

    client = APIClient()

    payload = {
        "email": "john@example.com",
        "password": "Password@123",
        "first_name": "John",
        "last_name": "Snow",
    }

    response = client.post("/api/auth/register/", payload, format="json")

    assert response.status_code == 400

@pytest.mark.django_db
def test_registration_fails_with_invalid_email():
    client = APIClient()

    payload = {
        "email": "invalid-email",
        "password": "Password@123",
        "first_name": "John",
        "last_name": "Snow",
    }

    response = client.post("/api/auth/register/", payload, format="json")

    assert response.status_code == 400
    assert "email" in response.data