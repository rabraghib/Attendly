import { Link } from 'react-router';

export default function Login() {
  return (
    <div>
      <h1>🔐 Login</h1>
      <Link to="/register">Don't have an account? Register</Link>
    </div>
  );
}
