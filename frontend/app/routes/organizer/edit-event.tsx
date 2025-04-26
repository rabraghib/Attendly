import { Link } from 'react-router';

export default function EditEvent() {
  return (
    <div>
      <h1>✏️ Edit Event</h1>
      <Link to="/organizer/organizer-events">Back to My Events</Link>
    </div>
  );
}
