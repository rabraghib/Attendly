from rest_framework import serializers

from backend.models import User, Event, Booking


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'avatar')

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('username', 'email', 'password', 'first_name', 'last_name', 'avatar')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
        )
        avatar = validated_data.get('avatar')
        if avatar:
            user.avatar = avatar
            user.save()
        return user

class EventSerializer(serializers.ModelSerializer):
    organizer = UserSerializer(read_only=True)
    remaining_spots = serializers.SerializerMethodField()
    my_booking = serializers.SerializerMethodField()
    can_edit = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = '__all__'
        read_only_fields = ['organizer', 'created_at', 'updated_at']

    def get_remaining_spots(self, obj):
        return obj.remaining_spots

    def get_my_booking(self, obj):
        user = self.context['request'].user
        if user.is_authenticated:
            booking = obj.bookings.filter(attendee=user).first()
            if booking:
                return {
                    'id': booking.id,
                    'quantity': booking.quantity,
                    'created_at': booking.created_at,
                }
        return None

    def get_can_edit(self, obj):
        user = self.context['request'].user
        return user.is_authenticated and user.id == obj.organizer.id


class EventDetailSerializer(EventSerializer):
    related_events = serializers.SerializerMethodField()

    class Meta(EventSerializer.Meta):
        read_only_fields = EventSerializer.Meta.read_only_fields + ['related_events']

    def get_related_events(self, obj):
        related_events = Event.objects.filter(
            organizer=obj.organizer,
            published=True
        ).exclude(id=obj.id).order_by('?')[:6]
        
        return EventSerializer(related_events, many=True, context=self.context).data


class BookingSerializer(serializers.ModelSerializer):
    attendee = UserSerializer(read_only=True)
    event = EventSerializer(read_only=True)

    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ['attendee', 'created_at']