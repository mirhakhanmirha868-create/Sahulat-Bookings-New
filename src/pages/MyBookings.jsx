
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  Clock,
  MapPin,
  ClipboardList,
  ArrowLeft,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

function MyBookings() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [bookings] = useState(() => {
    const allBookings = JSON.parse(
      localStorage.getItem('sahulatBookings') || '[]'
    );

    return allBookings
      .filter((booking) => booking.userEmail === user?.email)
      .reverse();
  });

  return (
    <div className="mx-auto max-w-5xl">

      {/* Heading */}
      <div className="mb-8">

        <button
          onClick={() => navigate('/customer-dashboard')}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#81747d] transition hover:text-maroon dark:text-[#c2b5bd] dark:hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <p className="text-xs font-bold tracking-widest text-purple">
          CUSTOMER PANEL
        </p>

        <h1 className="mt-2 font-display text-3xl font-bold text-[#351323] dark:text-white">
          My Bookings
        </h1>

        <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
          View and track all your service bookings.
        </p>

      </div>

      {/* Summary */}
      <div className="mb-8 flex items-center gap-4 rounded-2xl border border-[#eee7e8] bg-white p-5 dark:border-[#40323a] dark:bg-[#2b2029]">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493443] dark:text-[#f0dce5]">
          <ClipboardList size={25} />
        </div>

        <div>
          <h3 className="text-2xl font-bold text-[#351323] dark:text-white">
            {bookings.length}
          </h3>
          <p className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
            Total Bookings
          </p>
        </div>

      </div>

      {/* Booking List */}
      <section className="space-y-5">

        {bookings.length === 0 ? (

          <div className="rounded-2xl border border-dashed border-[#d9cbd3] bg-white px-5 py-16 text-center dark:border-[#51404a] dark:bg-[#2b2029]">

            <CalendarDays size={42} className="mx-auto text-purple" />

            <h2 className="mt-5 font-display text-2xl font-semibold text-[#351323] dark:text-white">
              No Bookings Yet
            </h2>

            <p className="mt-3 text-sm text-[#81747d] dark:text-[#c2b5bd]">
              You haven't booked any service yet.
            </p>

            <button
              onClick={() => navigate('/services')}
              className="mt-6 rounded-xl bg-maroon px-6 py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark"
            >
              Explore Services
            </button>

          </div>

        ) : (

          bookings.map((booking) => (

            <div
              className="rounded-2xl border border-[#eee7e8] bg-white p-5 shadow-sm sm:p-7 dark:border-[#40323a] dark:bg-[#2b2029]"
              key={booking.id}
            >

              {/* Booking Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-[#eee7e8] pb-5 sm:flex-row sm:items-start dark:border-[#51404a]">

                <div>
                  <p className="text-xs font-bold tracking-widest text-purple">
                    SERVICE BOOKING
                  </p>

                  <h2 className="mt-2 font-display text-xl font-semibold text-[#351323] dark:text-white">
                    {booking.serviceName}
                  </h2>

                  <strong className="mt-2 block text-base text-maroon dark:text-[#e5b9ce]">
                    Rs. {booking.price}
                  </strong>
                </div>

                <span
                  className={`w-fit rounded-full px-4 py-2 text-xs font-bold capitalize ${
                    booking.status?.toLowerCase() === 'completed'
                      ? 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300'
                      : booking.status?.toLowerCase() === 'rejected'
                      ? 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                      : booking.status?.toLowerCase() === 'accepted'
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                  }`}
                >
                  {booking.status}
                </span>

              </div>

              {/* Booking Details */}
              <div className="grid gap-4 pt-5 sm:grid-cols-2">

                <p className="flex items-center gap-3 text-sm text-[#65545f] dark:text-[#c2b5bd]">
                  <CalendarDays size={18} className="shrink-0 text-purple" />
                  {booking.date}
                </p>

                <p className="flex items-center gap-3 text-sm text-[#65545f] dark:text-[#c2b5bd]">
                  <Clock size={18} className="shrink-0 text-purple" />
                  {booking.time}
                </p>

                <p className="flex items-start gap-3 text-sm text-[#65545f] sm:col-span-2 dark:text-[#c2b5bd]">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-purple" />
                  {booking.address}
                </p>

              </div>

              {/* Notes */}
              {booking.notes && (
                <div className="mt-5 rounded-xl bg-[#faf7f5] p-4 dark:bg-[#211820]">
                  <strong className="text-sm text-[#351323] dark:text-white">
                    Additional Notes:
                  </strong>

                  <p className="mt-2 text-sm leading-6 text-[#81747d] dark:text-[#c2b5bd]">
                    {booking.notes}
                  </p>
                </div>
              )}

            </div>

          ))

        )}

      </section>

    </div>
  );
}

export default MyBookings;
