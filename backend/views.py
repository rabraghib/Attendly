from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import generics
from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAuthenticatedOrReadOnly
from rest_framework.response import Response

from backend.models import User, Event, Booking
from backend.serializers import UserSerializer, RegisterSerializer, EventSerializer, BookingSerializer

class AuthRegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

class AuthProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


class FeaturedEventListView(generics.ListAPIView):
    queryset = Event.objects.filter(published=True).order_by('-start_datetime')[:6]
    serializer_class = EventSerializer
    permission_classes = [AllowAny]


class EventListPagination(PageNumberPagination):
    page_size = 12
    page_size_query_param = 'page_size'
    max_page_size = 100
    def get_paginated_response(self, data):
        return Response({
            'results': data,
            'pagination': {
                'count': self.page.paginator.count,
                'next': self.get_next_link(),
                'previous': self.get_previous_link(),
                'range': [self.page.start_index(), self.page.end_index()],
            },
        })


class EventListCreateView(generics.ListCreateAPIView):
    queryset = Event.objects.filter(published=True).order_by('-start_datetime')
    serializer_class = EventSerializer

    pagination_class = EventListPagination
    permission_classes = [IsAuthenticatedOrReadOnly]

    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['location_type']
    search_fields = ['title', 'description', 'category']
    ordering_fields = ['start_datetime']

    def perform_create(self, serializer):
        serializer.save(organizer=self.request.user)

class EventDetailView(generics.RetrieveAPIView):
    queryset = Event.objects.filter(published=True)
    serializer_class = EventSerializer
    permission_classes = [AllowAny]

class BookingListCreateView(generics.ListCreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(attendee=self.request.user)

    def perform_create(self, serializer):
        event_id = self.request.data.get('event')
        serializer.save(attendee=self.request.user, event_id=event_id)

class BookingDetailView(generics.RetrieveAPIView):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]
