import pytest
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

User = get_user_model()


@pytest.mark.django_db
def test_authenticated_user_can_create_vehicle():
    user = User.objects.create_user(
        username="admin@example.com",
        email="admin@example.com",
        password="Password@123",
    )

    refresh = RefreshToken.for_user(user)

    client = APIClient()

    client.credentials(
        HTTP_AUTHORIZATION=f"Bearer {refresh.access_token}"
    )

    payload = {
        "make": "Toyota",
        "model": "Fortuner",
        "category": "SUV",
        "price": 4500000,
        "quantity": 5,
    }

    response = client.post(
        "/api/vehicles/",
        payload,
        format="json",
    )

    assert response.status_code == 201