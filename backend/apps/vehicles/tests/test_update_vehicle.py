import pytest

from django.contrib.auth import get_user_model

from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

from apps.vehicles.models import Vehicle

User = get_user_model()


@pytest.mark.django_db
def test_authenticated_user_can_update_vehicle():
    user = User.objects.create_user(
        username="user@example.com",
        email="user@example.com",
        password="Password@123",
    )

    refresh = RefreshToken.for_user(user)

    vehicle = Vehicle.objects.create(
        make="Toyota",
        model="Fortuner",
        category="SUV",
        price=4500000,
        quantity=5,
    )

    client = APIClient()

    client.credentials(
        HTTP_AUTHORIZATION=f"Bearer {refresh.access_token}"
    )

    response = client.put(
        f"/api/vehicles/{vehicle.id}/",
        {
            "make": "Toyota",
            "model": "Fortuner Legender",
            "category": "SUV",
            "price": 4700000,
            "quantity": 6,
        },
        format="json",
    )

    vehicle.refresh_from_db()

    assert response.status_code == 200
    assert vehicle.model == "Fortuner Legender"
    assert vehicle.price == 4700000
    assert vehicle.quantity == 6