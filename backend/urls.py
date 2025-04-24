
from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from backend.views import AuthRegisterView, AuthProfileView

urlpatterns = [
    path("auth/login", TokenObtainPairView.as_view()),
    path("auth/refresh", TokenRefreshView.as_view()),
    path("auth/register", AuthRegisterView.as_view()),
    path('auth/me', AuthProfileView.as_view()),
]