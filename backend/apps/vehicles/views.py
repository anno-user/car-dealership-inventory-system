from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .filters import VehicleFilter
from .models import Vehicle
from .permissions import IsAdminUserRole
from .serializers import VehicleSerializer
from .services import VehicleService


class VehicleViewSet(viewsets.ModelViewSet):
    queryset = Vehicle.objects.all()
    serializer_class = VehicleSerializer
    permission_classes = [IsAuthenticated]
    filterset_class = VehicleFilter

    def get_permissions(self):
        if self.action == "destroy":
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
        if request.user.role != "ADMIN":
            return Response(
                {"detail": "You do not have permission to perform this action."},
                status=403,
            )
    
        vehicle = self.get_object()
    
        quantity = request.data.get("quantity", 0)
    
        updated_vehicle = VehicleService.restock(
            vehicle,
            int(quantity),
        )
    
        serializer = self.get_serializer(updated_vehicle)
    
        return Response(serializer.data)