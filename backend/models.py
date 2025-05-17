from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True)
    def __str__(self):
        return self.username


class Event(models.Model):
    LOCATION_CHOICES = [
        ('physical', 'Physical'),
        ('online', 'Online'),
    ]
    organizer = models.ForeignKey('User', on_delete=models.CASCADE, related_name='organized_events')
    title = models.CharField(max_length=255)
    description = models.TextField()
    category = models.CharField(max_length=100)
    start_datetime = models.DateTimeField()
    end_datetime = models.DateTimeField()
    location_type = models.CharField(max_length=10, choices=LOCATION_CHOICES)
    location = models.CharField(max_length=255)
    capacity = models.PositiveIntegerField()
    published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def remaining_spots(self):
        booked = self.bookings.aggregate(total=models.Sum('quantity'))['total'] or 0
        return max(self.capacity - booked, 0)

    def __str__(self):
        return self.title

class Booking(models.Model):
    attendee = models.ForeignKey('User', on_delete=models.CASCADE, related_name='bookings')
    event = models.ForeignKey('Event', on_delete=models.CASCADE, related_name='bookings')
    quantity = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('attendee', 'event')

    def __str__(self):
        return f"{self.attendee.username} - {self.event.title}"
