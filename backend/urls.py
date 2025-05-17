
from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from backend.views import AuthRegisterView, AuthProfileView, EventListCreateView, EventDetailView, \
    BookingListCreateView, BookingDetailView, FeaturedEventListView, OrganizerEventView

urlpatterns = [
    path("auth/login", TokenObtainPairView.as_view()),
    path("auth/refresh", TokenRefreshView.as_view()),
    path("auth/register", AuthRegisterView.as_view()),
    path('auth/me', AuthProfileView.as_view()),

    path("events", EventListCreateView.as_view()),
    path("events/featured", FeaturedEventListView.as_view()),
    path("events/<int:pk>", EventDetailView.as_view()),
    path("organizer/events", OrganizerEventView.as_view()),

    path("bookings", BookingListCreateView.as_view()),
    path("bookings/<int:pk>", BookingDetailView.as_view()),
]