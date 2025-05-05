import type { IEvent } from '~/core/models';
import { truncateText } from '../utils/text';
import { Badge } from './Badge';
import { Link } from 'react-router';
import { formatEventPeriod } from '../utils/time';

export default function EventCard({ event }: { event: IEvent }) {
  const formatted = formatEventPeriod(event.start_datetime, event.end_datetime);

  return (
    <Link
      to={`/events/${event.id}`}
      className="flex flex-col bg-white border border-slate-100 rounded-lg overflow-hidden cursor-pointer shadow hover:shadow-lg"
    >
      <div className="p-5 grow shrink">
        <h3 className="text-lg font-semibold text-slate-900">{event.title}</h3>
        <p className="mb-4 text-sm text-slate-600">
          By @{event.organizer.username}
        </p>

        <p title={`${event.description}`} className="text-sm text-slate-600">
          {truncateText(event.description)}
        </p>
      </div>
      <div className="bg-stone-100 px-5 py-3 border-t border-stone-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm mb-1 font-medium text-slate-900">
              {formatted.formattedDate}
            </p>
            {formatted.formattedDate && (
              <p className="text-xs text-slate-600">
                {formatted.formattedTime}
              </p>
            )}
          </div>
          <div>
            {!event.published && (
              <Badge className="ml-2" color="amber">
                Draft
              </Badge>
            )}
            <Badge>{event.category}</Badge>
          </div>
        </div>
      </div>
    </Link>
  );
}
