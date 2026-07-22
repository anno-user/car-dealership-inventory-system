# apps/accounts/tests/test_register.py

import pytest
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
User = get_user_model()

@pytest.mark.django_db
def test_user_can_register_successfully(api_client, registration_payload):

    response = api_client.post(
    "/api/auth/register/",
    registration_payload,
    format="json",
    )

    assert response.status_code == 201

    assert User.objects.count() == 1

@pytest.mark.django_db
def test_registration_fails_when_email_already_exists(api_client,registration_payload,):
    User.objects.create_user(
        username="john@example.com",
        email="john@example.com",
        password="Password@123",
    )


    response = api_client.post(
    "/api/auth/register/",
    registration_payload,
    format="json",
    )

    assert response.status_code == 400

@pytest.mark.django_db
def test_registration_fails_with_invalid_email(
    api_client,
    registration_payload,
):
    registration_payload["email"] = "invalid-email"

    response = api_client.post(
        "/api/auth/register/",
        registration_payload,
        format="json",
    )

    assert response.status_code == 400
    assert "email" in response.data



@pytest.mark.django_db
@pytest.mark.parametrize(
    "missing_field",
    ["email", "password", "first_name", "last_name"],
)
def test_registration_requires_all_fields(
    api_client,
    registration_payload,
    missing_field,
):
    registration_payload.pop(missing_field)

    response = api_client.post(
        "/api/auth/register/",
        registration_payload,
        format="json",
    )

    assert response.status_code == 400
    assert missing_field in response.data