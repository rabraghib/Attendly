import { Link } from 'react-router';

export default function Home() {
  return (
    <div>
      <h1>🏠 Home Page</h1>
      <Link to="/events">View All Events</Link>
    </div>
  );
}
