import type { ReactNode } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { useAuth } from '~/core/auth';
import SubmitButton from '~/shared/components/SubmitButton';

const NavbarLink = ({ to, children }: { to: string; children: ReactNode }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-sm font-medium ${
          isActive ? 'text-black' : 'text-slate-600 hover:text-indigo-700'
        }`
      }
    >
      {children}
    </NavLink>
  );
};

const Navbar = () => {
  const { isAuthenticated } = useAuth();

  return (
    <nav className="bg-white/50 backdrop-blur-lg border-b border-slate-300 sticky top-0 text-slate-800">
      <div className="app-container py-2">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-xl font-semibold">
            Attendly
          </Link>

          {isAuthenticated && (
            <div className="hidden md:flex gap-4">
              <NavbarLink to="/events">Discover Events</NavbarLink>
              <NavbarLink to="/my-bookings">My Bookings</NavbarLink>
              <NavbarLink to="/organizer/events">Organizer</NavbarLink>
            </div>
          )}

          <div className="space-x-4">
            {isAuthenticated ? (
              <Link to="/profile">
                <SubmitButton>My Profile</SubmitButton>
              </Link>
            ) : (
              <Link to="/login">
                <SubmitButton>Get Started</SubmitButton>
              </Link>
            )}
          </div>
        </div>
        {isAuthenticated && (
          <div className="flex h-10 items-center justify-center gap-4 md:hidden">
            <NavbarLink to="/events">Discover Events</NavbarLink>
            <NavbarLink to="/my-bookings">My Bookings</NavbarLink>
            <NavbarLink to="/organizer/events">Organizer</NavbarLink>
          </div>
        )}
      </div>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-white text-slate-700 border-t border-slate-300">
      <div className="app-container py-6 text-center space-y-2">
        <p>&copy; {new Date().getFullYear()} Attendly. All Rights Reserved.</p>
        <p>Made with ❤️ by Rabyâ Raghib</p>
      </div>
    </footer>
  );
};

const Layout = () => {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="grow flex flex-col">
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  );
};

export default Layout;
