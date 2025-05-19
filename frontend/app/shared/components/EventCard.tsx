import type { IEvent } from '~/core/models';
import { Badge } from './Badge';
import { Link } from 'react-router';
import { formatEventPeriod } from '../utils/time';
import { GlobeIcon, MapPinIcon, CalendarIcon, ClockIcon } from 'lucide-react';

export default function EventCard({ event }: { event: IEvent }) {
  const formatted = formatEventPeriod(event.start_datetime, event.end_datetime);

  return (
    <Link
      to={`/events/${event.id}`}
      className="flex flex-col bg-white border border-slate-100 rounded-lg overflow-hidden cursor-pointer shadow hover:shadow-lg"
    >
      <div className="p-5 grow flex flex-col shrink">
        <div className="grow space-y-2">
          <h3 className="text-lg font-semibold text-slate-900 pr-10">
            {event.title}
          </h3>
          <p
            title={`${event.description}`}
            className="text-sm text-slate-600 line-clamp-3"
          >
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
      </div>
      <div className="bg-stone-100 px-5 py-3 border-t border-stone-200">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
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
          <div className="flex gap-2 flex-wrap justify-end">
            <Badge>{event.category}</Badge>
            {!event.published && <Badge color="amber">Draft</Badge>}
            {event.location_type === 'online' ? (
              <Badge color="redOutline">Online</Badge>
            ) : (
              <Badge color="slateOutline">In-Person</Badge>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
