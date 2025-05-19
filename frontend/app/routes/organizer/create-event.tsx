import { CreateEventForm } from '~/shared/events/CreateEventForm';

export default function CreateEvent() {
  return (
    <div className="app-container pt-6 pb-14">
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-slate-900">Create Event</h1>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <CreateEventForm />
        </div>
      </div>
    </div>
  );
}
