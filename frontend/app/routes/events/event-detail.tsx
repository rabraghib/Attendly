import { Link, useParams } from 'react-router';
import { useAPIGet } from '~/core/fetch';
import type { IEvent } from '~/core/models';
import { Badge } from '~/shared/components/Badge';
import { BookingForm } from '~/shared/events/BookingForm';
import { PublishEventButton } from '~/shared/events/PublishEventButton';
import {
  CalendarIcon,
  ClockIcon,
  GlobeIcon,
  MapPinIcon,
  PencilIcon,
} from 'lucide-react';
import { formatEventPeriod } from '~/shared/utils/time';
import EventCard from '~/shared/components/EventCard';

export default function EventDetail() {
  const { eventId } = useParams();
  const {
    data: event,
    loading,
    error,
  } = useAPIGet<IEvent>(`/events/${eventId}`);
  if (!event) {
    return (
      <div className="app-container pt-6 pb-10">
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
      </div>
    );
  }

  return (
    <div className="app-container pt-6 pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2">
          <EventDetailContent event={event} />
        </div>
        {event.published ? (
          <BookingForm event={event} />
        ) : (
          <PublishEventButton event={event} />
        )}
      </div>

      {event.related_events && event.related_events.length > 0 && (
        <div className="mt-14">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">
            Other events by {event.organizer.first_name}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {event.related_events.map((relatedEvent) => (
              <EventCard key={relatedEvent.id} event={relatedEvent} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function EventDetailContent({ event }: { event: IEvent }) {
  const formatted = formatEventPeriod(event.start_datetime, event.end_datetime);
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-slate-900">
            {event.title}
          </h1>
          {true && (
            <Link
              to={`/my-events/${event.id}/edit`}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50"
            >
              <PencilIcon className="size-4" />
              Edit Event
            </Link>
          )}
        </div>
        <p className="text-base text-slate-600 line-clamp-3">
          {event.description}
        </p>
      </div>
      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2">
          <CalendarIcon className="size-4 text-slate-600 shrink-0" />
          <p className="text-sm">
            {formatted.isSameYear
              ? formatted.startDate
              : formatted.startDateWithYear}
            {!formatted.isSameDay && ` - ${formatted.endDateWithYear}`}
          </p>
        </div>
        {formatted.isSameDay && (
          <div className="flex items-center gap-2">
            <ClockIcon className="size-4 text-slate-600 shrink-0" />
            <p className="text-sm">
              {formatted.startTime} - {formatted.endTime}
            </p>
          </div>
        )}
        <div className="flex items-center gap-2">
          {event.location_type === 'online' ? (
            <GlobeIcon className="size-4 text-slate-600 shrink-0" />
          ) : (
            <MapPinIcon className="size-4 text-slate-600 shrink-0" />
          )}
          <p className="text-sm">{event.location}</p>
        </div>
      </div>
      <div className="flex gap-2 flex-wrap">
        <Badge>{event.category}</Badge>
        {!event.published && <Badge color="amber">Draft</Badge>}
        {event.location_type === 'online' ? (
          <Badge color="redOutline">Online</Badge>
        ) : (
          <Badge color="slateOutline">In-Person</Badge>
        )}
      </div>
      <div className="flex items-center gap-2">
        <img
          src={event.organizer.avatar}
          alt={`${event.organizer.first_name} ${event.organizer.last_name}`}
          className="size-8 rounded-full object-cover border border-slate-200 bg-slate-100"
        />
        <div>
          <p className="text-sm font-medium text-slate-900">
            {event.organizer.first_name} {event.organizer.last_name}
          </p>
          <p className="text-xs text-slate-600">Organizer</p>
        </div>
      </div>
    </div>
  );
}
