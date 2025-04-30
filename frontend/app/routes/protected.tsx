import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { ACCESS_TOKEN_KEY } from '~/core/constants';

export default function Protected() {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = !!localStorage.getItem(ACCESS_TOKEN_KEY);
    if (!isLoggedIn) navigate('/login');
  }, [navigate]);

  return <Outlet />;
}
