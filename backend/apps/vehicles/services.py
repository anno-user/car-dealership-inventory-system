from rest_framework.exceptions import ValidationError

from .models import Vehicle


class VehicleService:
    @staticmethod
    def purchase(vehicle: Vehicle) -> Vehicle:
        if vehicle.quantity <= 0:
            raise ValidationError(
                {"detail": "Vehicle is out of stock."}
            )

        vehicle.quantity -= 1
        vehicle.save(update_fields=["quantity"])

        return vehicle

    @staticmethod
    def restock(vehicle: Vehicle, quantity: int) -> Vehicle:
        if quantity <= 0:
            raise ValidationError(
                {"detail": "Restock quantity must be greater than zero."}
            )
    
        vehicle.quantity += quantity
        vehicle.save(update_fields=["quantity"])
    
        return vehicle