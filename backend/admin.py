from django.contrib import admin
from backend.models import User, Event, Booking

# Register your models here.
admin.site.register([User, Event, Booking])
