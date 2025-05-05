import random
from django.core.management.base import BaseCommand
from django.utils import timezone
from faker import Faker
from backend.models import Event, User

fake = Faker()

class Command(BaseCommand):
    help = "Seed the database with 100 dummy events"

    def handle(self, *args, **kwargs):
        organizer = User.objects.filter(is_staff=True).first()
        if not organizer:
            self.stdout.write(self.style.ERROR("Create an admin user first.."))
            return

        for _ in range(100):
            start = fake.future_datetime(end_date="+30d", tzinfo=timezone.utc)
            end = start + timezone.timedelta(hours=random.randint(1, 8))

            Event.objects.create(
                organizer=organizer,
                title=fake.catch_phrase(),
                description=fake.paragraph(),
                category=random.choice(["Tech", "Health", "Business", "Art", "Education"]),
                start_datetime=start,
                end_datetime=end,
                location_type=random.choice(["physical", "online"]),
                location=fake.address(),
                capacity=random.randint(10, 100),
                published=random.choice([True, False]),
            )

        self.stdout.write(self.style.SUCCESS("Successfully created 100 events."))
