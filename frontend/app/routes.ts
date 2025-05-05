import {
  index,
  layout,
  route,
  type RouteConfig,
} from '@react-router/dev/routes';

export default [
  layout('./routes/auth/_layout.tsx', [
    route('login', 'routes/auth/login.tsx'),
    route('register', 'routes/auth/register.tsx'),
  ]),

  layout('./routes/_layout.tsx', [
    index('routes/home.tsx'),
    route('events', 'routes/events/events.tsx'),
    route('events/:eventId', 'routes/events/event-detail.tsx'),

    layout('./routes/protected.tsx', [
      route('profile', 'routes/profile.tsx'),

      route('my-bookings', 'routes/bookings/my-bookings.tsx'),
      route('events/:eventId/book', 'routes/bookings/booking.tsx'),

      route('organizer/events', 'routes/organizer/organizer-events.tsx'),
      route('organizer/events/create', 'routes/organizer/create-event.tsx'),
      route(
        'organizer/events/:eventId/edit',
        'routes/organizer/edit-event.tsx'
      ),
    ]),
  ]),
] satisfies RouteConfig;
