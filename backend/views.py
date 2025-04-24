from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, AllowAny

from backend.models import User
from backend.serializers import UserSerializer, RegisterSerializer


class AuthRegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

class AuthProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user