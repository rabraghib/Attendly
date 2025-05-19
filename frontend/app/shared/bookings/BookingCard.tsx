import { Link } from 'react-router';
import { useState } from 'react';
import type { IBooking } from '~/core/models';
import { Badge } from '~/shared/components/Badge';
import { formatEventPeriod } from '~/shared/utils/time';
import api from '~/core/api';
import { handleFormError } from '~/shared/utils/errors';
import {
  CalendarIcon,
  ClockIcon,
  GlobeIcon,
  MapPinIcon,
  TicketIcon,
  XIcon,
} from 'lucide-react';
import IconButton from '~/shared/components/IconButton';

type BookingCardProps = {
  booking: IBooking;
  onCancel?: () => void;
};

export default function BookingCard({ booking, onCancel }: BookingCardProps) {
  const { event } = booking;
  const [isCancelling, setIsCancelling] = useState(false);
  const formatted = formatEventPeriod(event.start_datetime, event.end_datetime);
  const bookingDate = new Date(booking.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const handleCancel = async () => {
    if (!confirm('Are you sure you want to cancel this booking?')) {
      return;
    }
    try {
      setIsCancelling(true);
      await api.delete(`/bookings/${booking.id}`);
      onCancel?.();
    } catch (error) {
      handleFormError(error);
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex flex-col p-5 space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-full">
          <TicketIcon className="size-4 text-blue-600" />
          <span className="text-sm font-medium text-blue-700 whitespace-nowrap">
            {booking.quantity} ticket{booking.quantity > 1 ? 's' : ''}
          </span>
        </div>

        <IconButton
          onClick={handleCancel}
          disabled={isCancelling}
          className="size-8"
          themeClassName="bg-red-50 not-disabled:hover:bg-red-100 text-red-600"
        >
          <XIcon className="size-5" />
        </IconButton>
      </div>
      <div className="space-y-2">
        <Link
          to={`/events/${event.id}`}
          className="text-lg font-semibold text-slate-900 hover:text-blue-600"
        >
          {event.title}
        </Link>
        <p className="text-sm text-slate-600 line-clamp-2">
          {event.description}
        </p>
      </div>

      <div className="space-y-2">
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

      <div className="grow shrink"></div>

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

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Badge>{event.category}</Badge>
          {event.location_type === 'online' ? (
            <Badge color="redOutline">Online</Badge>
          ) : (
            <Badge color="slateOutline">In-Person</Badge>
          )}
        </div>
        <div className="text-xs text-slate-500">Booked on {bookingDate}</div>
      </div>
    </div>
  );
}
