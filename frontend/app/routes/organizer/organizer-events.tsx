import { useState } from 'react';
import { useAPIGet } from '~/core/fetch';
import type { IEvent, PaginatedResult } from '~/core/models';
import EventCard from '~/shared/components/EventCard';
import PaginationBar from '~/shared/components/PaginationBar';

export default function OrganizerEvents() {
  const [searchUrl, setSearchUrl] = useState('/organizer/events');
  const { data: result } = useAPIGet<PaginatedResult<IEvent>>(searchUrl);

  return (
    <div className="app-container pt-6 pb-10 space-y-6">
      <div className="flex justify-between gap-4">
        <h2 className="text-2xl font-semibold text-slate-900">My Events</h2>
        {result && result.pagination.count > 0 && (
          <PaginationBar
            metadata={result.pagination}
            onPageChange={(pageLink) => setSearchUrl(pageLink)}
          />
        )}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {result?.results?.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
