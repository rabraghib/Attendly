import { Link } from 'react-router';

export default function CreateEvent() {
  return (
    <div>
      <h1>➕ Create Event</h1>
      <Link to="/my-events">Back to My Events</Link>
    </div>
  );
}
