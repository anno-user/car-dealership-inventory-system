from rest_framework import serializers

from .models import Vehicle


class VehicleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vehicle
        fields = (
            "id",
            "make",
            "model",
            "category",
            "price",
            "quantity",
        )

class RestockSerializer(serializers.Serializer):
    quantity = serializers.IntegerField(min_value=1)