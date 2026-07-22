import pytest

from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

from apps.vehicles.models import Vehicle

User = get_user_model()


@pytest.mark.django_db
def test_purchase_vehicle_reduces_stock():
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

    response = client.post(
        f"/api/vehicles/{vehicle.id}/purchase/"
    )

    vehicle.refresh_from_db()

    assert response.status_code == 200
    assert vehicle.quantity == 4

    # Verify the API returns the updated vehicle
    assert response.data["quantity"] == 4
    assert response.data["make"] == "Toyota"
    assert response.data["model"] == "Fortuner"


@pytest.mark.django_db
def test_purchase_fails_when_vehicle_is_out_of_stock():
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
        quantity=0,
    )

    client = APIClient()

    client.credentials(
        HTTP_AUTHORIZATION=f"Bearer {refresh.access_token}"
    )

    response = client.post(
        f"/api/vehicles/{vehicle.id}/purchase/"
    )

    vehicle.refresh_from_db()

    assert response.status_code == 400
    assert vehicle.quantity == 0

    # Verify the error response
    assert response.data["detail"] == "Vehicle is out of stock."