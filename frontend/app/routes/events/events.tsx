import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { useAPIGet } from '~/core/fetch';
import type { IEvent, PaginatedResult } from '~/core/models';
import EventCard from '~/shared/components/EventCard';
import FormField from '~/shared/components/FormField';
import PaginationBar from '~/shared/components/PaginationBar';

type EventsFilters = {
  searchQuery: string;
  location?: 'physical' | 'online';
  sortBy?: 'start_desc';
};

export default function Events() {
  let [searchParams, setSearchParams] = useSearchParams();
  const filters = normalizeQueryParams(searchParams);

  const [searchUrl, setSearchUrl] = useState('/events');
  const { data: result } = useAPIGet<PaginatedResult<IEvent>>(searchUrl);

  useEffect(() => {
    const normalizedParams = normalizeQueryParams(searchParams);
    const filters: string[] = [
      `ordering=${
        normalizedParams.sortBy === 'start_desc'
          ? '-start_datetime'
          : 'start_datetime'
      }`,
    ];
    if (normalizedParams.searchQuery) {
      filters.push(`search=${normalizedParams.searchQuery}`);
    }
    if (normalizedParams.location) {
      filters.push(`location_type=${normalizedParams.location}`);
    }
    setSearchUrl(`/events?${filters.join('&')}`);
  }, [searchParams]);

  const handleSearchChange = (event: EventsFilters) => {
    const setSearchParamValue = (key: string, value?: string) => {
      if (value) {
        searchParams.set(key, value);
      } else {
        searchParams.delete(key);
      }
    };
    setSearchParamValue('search', event.searchQuery);
    setSearchParamValue('location', event.location);
    setSearchParamValue('sort', event.sortBy);
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div className="app-container pt-6 pb-10 space-y-6">
      <EventsFilters filters={filters} onChange={handleSearchChange} />

      {result && result.pagination.count > 0 && (
        <div className="flex justify-end">
          <PaginationBar
            metadata={result.pagination}
            onPageChange={(pageLink) => setSearchUrl(pageLink)}
          />
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {result?.results?.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}

type EventsFiltersProps = {
  filters: EventsFilters;
  onChange: (filters: EventsFilters) => void;
};

function EventsFilters({ filters, onChange }: EventsFiltersProps) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow flex items-center justify-between space-x-4">
      <FormField className="flex-1" label="Search:">
        <input
          type="text"
          className="px-3!"
          placeholder="Search events..."
          defaultValue={filters.searchQuery}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            onChange({
              ...filters,
              searchQuery: (event.target as HTMLInputElement).value,
            });
          }}
        />
      </FormField>
      <FormField className="flex-1" label="Location:">
        <select
          onChange={(event) =>
            onChange({
              ...filters,
              location: event.target.value as 'physical' | 'online',
            })
          }
        >
          <option value="">All</option>
          <option value="online">Online</option>
          <option value="physical">Physical</option>
        </select>
      </FormField>
      <FormField className="flex-1" label="Sort By:">
        <select
          onChange={(event) =>
            onChange({
              ...filters,
              sortBy: (event.target.value || undefined) as
                | 'start_desc'
                | undefined,
            })
          }
        >
          <option value="">Newest</option>
          <option value="start_desc">Oldest</option>
        </select>
      </FormField>
    </div>
  );
}

function normalizeQueryParams(queryParams: URLSearchParams): EventsFilters {
  const location = ['physical', 'online'].includes(
    queryParams.get('location') || ''
  )
    ? queryParams.get('location')
    : undefined;
  return {
    searchQuery: queryParams.get('search') || '',
    sortBy: queryParams.get('sort') == 'start_desc' ? 'start_desc' : undefined,
    location: location as 'physical' | 'online' | undefined,
  };
}
