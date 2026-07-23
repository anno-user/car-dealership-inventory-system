from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .filters import VehicleFilter
from .models import Vehicle
from .permissions import IsAdminUserRole
from .serializers import VehicleSerializer,RestockSerializer
from .services import VehicleService


class VehicleViewSet(viewsets.ModelViewSet):
    queryset = Vehicle.objects.all()
    serializer_class = VehicleSerializer
    permission_classes = [IsAuthenticated]
    filterset_class = VehicleFilter

    def get_permissions(self):
        if self.action in ["destroy", "restock"]:
            return [
                IsAuthenticated(),
                IsAdminUserRole(),
            ]

        return [permission() for permission in self.permission_classes]
    
    @action(
        detail=True,
        methods=["post"],
    )
    def purchase(self, request, pk=None):

        vehicle = self.get_object()

        VehicleService.purchase(vehicle)

        return Response(

            {

                "message": "Vehicle purchased successfully."

            }

        )

    @action(
    detail=True,
    methods=["post"],
    )
    def restock(self, request, pk=None):
        vehicle = self.get_object()

        serializer = RestockSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        updated_vehicle = VehicleService.restock(
            vehicle,
            serializer.validated_data["quantity"],
        )

        return Response(
            VehicleSerializer(updated_vehicle).data
        )

