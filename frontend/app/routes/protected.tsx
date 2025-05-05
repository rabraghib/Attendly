import { Navigate, Outlet } from 'react-router';
import { useAuth } from '~/core/auth';

export default function Protected() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
}
