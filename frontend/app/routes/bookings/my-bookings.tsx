import { useAPIGet } from '~/core/fetch';
import type { IBooking } from '~/core/models';
import BookingCard from '~/shared/bookings/BookingCard';

export default function MyBookings() {
  const {
    data: bookings,
    loading,
    error,
    refetch,
  } = useAPIGet<IBooking[]>('/bookings');

  if (!bookings) {
    return (
      <div className="app-container pt-6 pb-10">
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
      </div>
    );
  }

  return (
    <div className="app-container pt-6 pb-14">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">My Bookings</h1>
          <p className="text-slate-600 mt-1">
            View and manage your event bookings
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600">You haven't booked any events yet.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={refetch}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
