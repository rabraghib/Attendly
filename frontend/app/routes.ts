import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('profile', 'routes/profile.tsx'),

  route('login', 'routes/auth/login.tsx'),
  route('register', 'routes/auth/register.tsx'),

  route('events', 'routes/events/events.tsx'),
  route('events/:eventId', 'routes/events/event-detail.tsx'),

  route('my-bookings', 'routes/bookings/my-bookings.tsx'),
  route('events/:eventId/book', 'routes/bookings/booking.tsx'),

  route('organizer/events', 'routes/organizer/organizer-events.tsx'),
  route('organizer/events/create', 'routes/organizer/create-event.tsx'),
  route('organizer/events/:eventId/edit', 'routes/organizer/edit-event.tsx'),
] satisfies RouteConfig;
