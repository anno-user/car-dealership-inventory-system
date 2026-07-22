import pytest
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

from apps.vehicles.models import Vehicle

User = get_user_model()


@pytest.mark.django_db
def test_authenticated_user_can_list_vehicles():
    user = User.objects.create_user(
        username="john@example.com",
        email="john@example.com",
        password="Password@123",
    )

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
        price=1600000,
        quantity=3,
    )

    refresh = RefreshToken.for_user(user)

    client = APIClient()

    client.credentials(
        HTTP_AUTHORIZATION=f"Bearer {refresh.access_token}"
    )

    response = client.get("/api/vehicles/")

    assert response.status_code == 200
    assert len(response.data) == 2