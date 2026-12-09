
import { useState } from 'react';
import {
  BriefcaseBusiness,
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  MapPin,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

function ProviderDashboard() {
  const { user } = useAuth();

  const [bookings, setBookings] = useState(() => {
    return JSON.parse(
      localStorage.getItem('sahulatBookings') || '[]'
    );
  });

  const updateStatus = (bookingId, newStatus) => {
    const updatedBookings = bookings.map((booking) =>
      booking.id === bookingId
        ? { ...booking, status: newStatus }
        : booking
    );

    setBookings(updatedBookings);

    localStorage.setItem(
      'sahulatBookings',
      JSON.stringify(updatedBookings)
    );
  };

  const pending = bookings.filter(
    (booking) => booking.status === 'Pending'
  );

  const accepted = bookings.filter(
    (booking) => booking.status === 'Accepted'
  );

  const completed = bookings.filter(
    (booking) => booking.status === 'Completed'
  );

  return (
    <div className="min-h-screen bg-[#faf7f5] px-5 py-10 dark:bg-[#211820] sm:px-8 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Welcome */}
        <div className="mb-10">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
            PROVIDER PANEL
          </p>

          <h1 className="mt-3 font-display text-3xl font-bold text-[#351323] sm:text-4xl dark:text-white">
            Welcome, {user?.name || 'Provider'}!
          </h1>

          <p className="mt-3 text-sm text-[#81747d] dark:text-[#c2b5bd]">
            Manage customer service requests and appointments.
          </p>

        </div>

        {/* Statistics */}
        <div className="mb-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {/* Total */}
          <div className="flex items-center gap-4 rounded-2xl border border-[#eee7e8] bg-white p-5 dark:border-[#40323a] dark:bg-[#2b2029]">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
              <BriefcaseBusiness size={23} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#351323] dark:text-white">
                {bookings.length}
              </h3>
              <p className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Total Requests
              </p>
            </div>

          </div>

          {/* Pending */}
          <div className="flex items-center gap-4 rounded-2xl border border-[#eee7e8] bg-white p-5 dark:border-[#40323a] dark:bg-[#2b2029]">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
              <Clock size={23} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#351323] dark:text-white">
                {pending.length}
              </h3>
              <p className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Pending Requests
              </p>
            </div>

          </div>

          {/* Accepted */}
          <div className="flex items-center gap-4 rounded-2xl border border-[#eee7e8] bg-white p-5 dark:border-[#40323a] dark:bg-[#2b2029]">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
              <CalendarDays size={23} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#351323] dark:text-white">
                {accepted.length}
              </h3>
              <p className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Accepted
              </p>
            </div>

          </div>

          {/* Completed */}
          <div className="flex items-center gap-4 rounded-2xl border border-[#eee7e8] bg-white p-5 dark:border-[#40323a] dark:bg-[#2b2029]">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
              <CheckCircle size={23} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#351323] dark:text-white">
                {completed.length}
              </h3>
              <p className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Completed
              </p>
            </div>

          </div>

        </div>

        {/* Customer Requests */}
        <section>

          <div className="mb-7">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
              CUSTOMER REQUESTS
            </p>

            <h2 className="mt-2 font-display text-2xl font-bold text-[#351323] sm:text-3xl dark:text-white">
              Service Bookings
            </h2>

            <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
              Review and manage incoming bookings.
            </p>

          </div>

          {bookings.length === 0 ? (

            <div className="rounded-2xl border border-dashed border-[#d9cbd3] bg-white px-5 py-12 text-center dark:border-[#51404a] dark:bg-[#2b2029]">

              <CalendarDays
                size={38}
                className="mx-auto text-purple"
              />

              <h3 className="mt-4 font-display text-xl font-bold text-[#351323] dark:text-white">
                No Requests Yet
              </h3>

              <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                New customer bookings will appear here.
              </p>

            </div>

          ) : (

            <div className="space-y-5">

              {bookings.slice().reverse().map((booking) => (

                <div
                  className="rounded-2xl border border-[#eee7e8] bg-white p-5 shadow-sm sm:p-6 dark:border-[#40323a] dark:bg-[#2b2029]"
                  key={booking.id}
                >

                  <div className="flex flex-col justify-between gap-6 lg:flex-row">

                    {/* Booking Information */}
                    <div className="min-w-0">

                      <h3 className="font-display text-xl font-bold text-[#351323] dark:text-white">
                        {booking.serviceName}
                      </h3>

                      <p className="mt-3 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                        Customer: {booking.customerName || 'Customer'}
                      </p>

                      <div className="mt-4 space-y-3">

                        <p className="flex items-center gap-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                          <CalendarDays size={16} className="shrink-0 text-purple" />
                          {booking.date}
                        </p>

                        <p className="flex items-center gap-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                          <Clock size={16} className="shrink-0 text-purple" />
                          {booking.time}
                        </p>

                        <p className="flex items-start gap-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                          <MapPin size={16} className="mt-0.5 shrink-0 text-purple" />
                          {booking.address}
                        </p>

                      </div>

                      <strong className="mt-5 block text-base text-maroon dark:text-[#e5b9ce]">
                        Rs. {booking.price.toLocaleString()}
                      </strong>

                      <span className="mt-3 inline-block rounded-full bg-[#eee7f1] px-4 py-2 text-xs font-bold text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
                        {booking.status}
                      </span>

                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-start gap-3 lg:flex-col lg:justify-center">

                      {booking.status === 'Pending' && (
                        <>

                          <button
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
                            onClick={() => updateStatus(booking.id, 'Accepted')}
                          >
                            <CheckCircle size={16} />
                            Accept
                          </button>

                          <button
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                            onClick={() => updateStatus(booking.id, 'Rejected')}
                          >
                            <XCircle size={16} />
                            Reject
                          </button>

                        </>
                      )}

                      {booking.status === 'Accepted' && (

                        <button
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark"
                          onClick={() => updateStatus(booking.id, 'Completed')}
                        >
                          <CheckCircle size={16} />
                          Mark Completed
                        </button>

                      )}

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </div>
    </div>
  );
}

export default ProviderDashboard;
