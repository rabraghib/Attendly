import { Link } from 'react-router';

export default function CreateEvent() {
  return (
    <div>
      <h1>➕ Create Event</h1>
      <Link to="/organizer/organizer-events">Back to My Events</Link>
    </div>
  );
}
