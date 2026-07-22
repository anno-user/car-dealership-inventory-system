from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .permissions import IsAdminUserRole
from .models import Vehicle
from .serializers import VehicleSerializer
from .filters import VehicleFilter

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