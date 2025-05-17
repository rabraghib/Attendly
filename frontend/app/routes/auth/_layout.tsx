import { Outlet } from 'react-router';

export default function Layout() {
  return (
    <div className="grid items-center justify-items-center overflow-auto p-6 size-full">
      <div className="w-full max-w-md bg-white py-8 p-6 rounded-md">
        <Outlet />
      </div>
    </div>
  );
}
