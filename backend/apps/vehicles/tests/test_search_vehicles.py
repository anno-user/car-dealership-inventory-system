import pytest
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

from apps.vehicles.models import Vehicle

User = get_user_model()


@pytest.mark.django_db
def test_filter_vehicle_by_make():
    user = User.objects.create_user(
        username="admin@example.com",
        email="admin@example.com",
        password="Password@123",
    )

    refresh = RefreshToken.for_user(user)

    Vehicle.objects.create(
        make="Toyota",
        model="Fortuner",
        category="SUV",
        price=4500000,
        quantity=5,
    )

    Vehicle.objects.create(
        make="Honda",
        model="City",
        category="SEDAN",
        price=1500000,
        quantity=10,
    )

    client = APIClient()

    client.credentials(
        HTTP_AUTHORIZATION=f"Bearer {refresh.access_token}"
    )

    response = client.get(
        "/api/vehicles/?make=Toyota"
    )

    assert response.status_code == 200
    assert len(response.data) == 1
    assert response.data[0]["make"] == "Toyota"