import { Link } from 'react-router';
import { useAuth } from '~/core/auth';
import { useAPIGet } from '~/core/fetch';
import type { IEvent } from '~/core/models';
import EventCard from '~/shared/components/EventCard';
import SubmitButton from '~/shared/components/SubmitButton';

const VerticalDivider = () => (
  <div className="bg-indigo-200 h-20 m-auto p-px transform w-px"></div>
);

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { data: events } = useAPIGet<IEvent[]>('/events/featured');

  return (
    <>
      <div className="bg-gradient-to-b from-purple-100 to-transparent">
        <div className="app-container py-20 md:py-28 text-center">
          <h1 className="text-2xl md:text-4xl font-bold text-center text-slate-800">
            {!isAuthenticated
              ? 'Welcome to Attendly'
              : `Welcome back, ${user?.first_name || ''}`.trim()}
          </h1>
          <p className="mt-4 md:text-lg text-slate-600">
            {!isAuthenticated
              ? 'Discover and book events effortlessly.'
              : 'Manage your events and bookings with ease.'}
          </p>

          {!isAuthenticated && (
            <Link to="/login">
              <button className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                Get Started
              </button>
            </Link>
          )}
        </div>
      </div>
      <div className="app-container">
        {events?.length && (
          <>
            <VerticalDivider />
            <div className="pt-16 pb-32 space-y-10">
              <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-800">
                Discover Events
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {events?.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
              <div className="flex justify-center">
                <Link to="/events">
                  <SubmitButton>View All Events</SubmitButton>
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
