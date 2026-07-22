import pytest
from rest_framework.test import APIClient


@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def registration_payload():
    return {
        "email": "john@example.com",
        "password": "Password@123",
        "first_name": "John",
        "last_name": "Snow",
    }