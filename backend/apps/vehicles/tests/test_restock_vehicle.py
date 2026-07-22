import pytest

from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

from apps.vehicles.models import Vehicle

User = get_user_model()


@pytest.mark.django_db
def test_admin_can_restock_vehicle():
    admin = User.objects.create_user(
        username="admin@example.com",
        email="admin@example.com",
        password="Password@123",
        role="ADMIN",
    )

    refresh = RefreshToken.for_user(admin)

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
        f"/api/vehicles/{vehicle.id}/restock/",
        {
            "quantity": 10,
        },
        format="json",
    )

    vehicle.refresh_from_db()

    assert response.status_code == 200
    assert vehicle.quantity == 15

@pytest.mark.django_db
def test_non_admin_cannot_restock_vehicle():
    user = User.objects.create_user(
        username="user@example.com",
        email="user@example.com",
        password="Password@123",
        role="USER",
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
        f"/api/vehicles/{vehicle.id}/restock/",
        {
            "quantity": 5,
        },
        format="json",
    )

    assert response.status_code == 403


@pytest.mark.django_db
def test_restock_quantity_must_be_greater_than_zero():
    admin = User.objects.create_user(
        username="admin@example.com",
        email="admin@example.com",
        password="Password@123",
        role="ADMIN",
    )

    refresh = RefreshToken.for_user(admin)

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
        f"/api/vehicles/{vehicle.id}/restock/",
        {
            "quantity": 0,
        },
        format="json",
    )

    vehicle.refresh_from_db()

    assert response.status_code == 400
    assert vehicle.quantity == 5