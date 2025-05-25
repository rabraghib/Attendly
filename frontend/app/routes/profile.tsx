import { useEffect } from 'react';
import { Link } from 'react-router';
import { useAuth } from '~/core/auth';
import SubmitButton from '~/shared/components/SubmitButton';
import { EditProfileForm } from '~/shared/profile/EditProfileForm';

export default function Profile() {
  const { user, loading, refreshUser, logout } = useAuth();

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  if (loading) {
    return (
      <div className="app-container pt-6 pb-10">
        <p className="text-center text-slate-500">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="app-container pt-6 pb-10">
        <div className="text-center p-6">
          <p className="text-slate-600 mb-2">
            You must be logged in to view this page.
          </p>
          <Link to="/login" className="text-indigo-600 hover:underline">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container pt-6 pb-14">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="py-4 px-6 border-b border-slate-200">
            <h1 className="text-2xl font-semibold text-slate-900">Profile</h1>
          </div>

          <div className="p-6 space-y-4">
            <EditProfileForm user={user} />

            <SubmitButton onClick={logout} theme="danger">
              Logout
            </SubmitButton>
          </div>
        </div>
      </div>
    </div>
  );
}
