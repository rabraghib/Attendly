import { useEffect } from 'react';
import { Link } from 'react-router';
import { useAuth } from '~/core/auth';
import SubmitButton from '~/shared/components/SubmitButton';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6 space-y-4">
        {children}
      </div>
    </div>
  );
}

export default function Profile() {
  const { user, loading, refreshUser, logout } = useAuth();

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  if (loading) {
    return <p className="text-center text-slate-500">Loading...</p>;
  }

  if (!user) {
    return (
      <div className="text-center p-6">
        <p className="text-slate-600 mb-2">
          You must be logged in to view this page.
        </p>
        <Link to="/login" className="text-indigo-600 hover:underline">
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6 space-y-4">
        <div className="flex items-center space-x-4">
          <img
            src={user.avatar}
            className="size-16 rounded-full object-cover border border-slate-200 bg-slate-100"
          />
          <div>
            <h1 className="text-xl font-semibold text-slate-800">
              {user.first_name} {user.last_name}
            </h1>
            <p className="text-slate-500">@{user.username}</p>
          </div>
        </div>

        <p>
          <span className="font-medium text-slate-700">Email:</span>{' '}
          {user.email}
        </p>

        <SubmitButton onClick={logout} theme="danger">
          Logout
        </SubmitButton>
      </div>
    </div>
  );
}
