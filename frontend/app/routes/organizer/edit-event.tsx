import { useParams } from 'react-router';
import { useAPIGet } from '~/core/fetch';
import type { IEvent } from '~/core/models';
import { CreateEventForm } from '~/shared/events/CreateEventForm';

export default function EditEvent() {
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
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-slate-900">Edit Event</h1>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <CreateEventForm event={event} />
        </div>
      </div>
    </div>
  );
}
