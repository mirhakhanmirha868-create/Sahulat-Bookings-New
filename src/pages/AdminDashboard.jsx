
import { useState } from 'react';
import {
  Users,
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
} from 'lucide-react';

function AdminDashboard() {
  const [bookings, setBookings] = useState(() => {
    return JSON.parse(
      localStorage.getItem('sahulatBookings') || '[]'
    );
  });

  const updateStatus = (id, status) => {
    const updatedBookings = bookings.map((booking) =>
      booking.id === id
        ? { ...booking, status }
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

  const completed = bookings.filter(
    (booking) => booking.status === 'Completed'
  );

  const rejected = bookings.filter(
    (booking) => booking.status === 'Rejected'
  );

  const totalRevenue = completed.reduce(
    (total, booking) => total + Number(booking.price || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#faf7f5] px-5 py-10 dark:bg-[#211820] sm:px-8 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Welcome */}
        <div className="mb-10">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
            ADMIN PANEL
          </p>

          <h1 className="mt-3 font-display text-3xl font-bold text-[#351323] sm:text-4xl dark:text-white">
            Admin Dashboard
          </h1>

          <p className="mt-3 text-sm text-[#81747d] dark:text-[#c2b5bd]">
            Monitor bookings and manage the Sahulat platform.
          </p>

        </div>

        {/* Statistics */}
        <div className="mb-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {/* Total Bookings */}
          <div className="flex items-center gap-4 rounded-2xl border border-[#eee7e8] bg-white p-5 dark:border-[#40323a] dark:bg-[#2b2029]">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
              <CalendarDays size={23} />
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
                Pending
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

          {/* Rejected */}
          <div className="flex items-center gap-4 rounded-2xl border border-[#eee7e8] bg-white p-5 dark:border-[#40323a] dark:bg-[#2b2029]">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
              <XCircle size={23} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#351323] dark:text-white">
                {rejected.length}
              </h3>
              <p className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Rejected
              </p>
            </div>

          </div>

          {/* Revenue */}
          <div className="flex items-center gap-4 rounded-2xl border border-[#eee7e8] bg-white p-5 dark:border-[#40323a] dark:bg-[#2b2029] sm:col-span-2 xl:col-span-1">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
              <TrendingUp size={23} />
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#351323] dark:text-white">
                Rs. {totalRevenue.toLocaleString()}
              </h3>
              <p className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Completed Booking Value
              </p>
            </div>

          </div>

        </div>

        {/* All Bookings */}
        <section>

          <div className="mb-7">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
              PLATFORM MANAGEMENT
            </p>

            <h2 className="mt-2 font-display text-2xl font-bold text-[#351323] sm:text-3xl dark:text-white">
              All Customer Bookings
            </h2>

            <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
              Review and update booking status.
            </p>

          </div>

          {bookings.length === 0 ? (

            <div className="rounded-2xl border border-dashed border-[#d9cbd3] bg-white px-5 py-12 text-center dark:border-[#51404a] dark:bg-[#2b2029]">

              <Users
                size={38}
                className="mx-auto text-purple"
              />

              <h3 className="mt-4 font-display text-xl font-bold text-[#351323] dark:text-white">
                No Bookings Available
              </h3>

              <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Customer bookings will appear here.
              </p>

            </div>

          ) : (

            <div className="space-y-5">

              {bookings.slice().reverse().map((booking) => (

                <div
                  key={booking.id}
                  className="rounded-2xl border border-[#eee7e8] bg-white p-5 shadow-sm sm:p-6 dark:border-[#40323a] dark:bg-[#2b2029]"
                >

                  <div className="flex flex-col justify-between gap-6 lg:flex-row">

                    {/* Booking Information */}
                    <div className="min-w-0">

                      <h3 className="font-display text-xl font-bold text-[#351323] dark:text-white">
                        {booking.serviceName}
                      </h3>

                      <div className="mt-4 space-y-3">

                        <p className="break-all text-sm text-[#81747d] dark:text-[#c2b5bd]">
                          Customer: {booking.customerName || 'Customer'}
                        </p>

                        <p className="break-all text-sm text-[#81747d] dark:text-[#c2b5bd]">
                          Email: {booking.userEmail || 'Not available'}
                        </p>

                        <p className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                          Date: {booking.date}
                        </p>

                        <p className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                          Time: {booking.time}
                        </p>

                        <p className="break-words text-sm text-[#81747d] dark:text-[#c2b5bd]">
                          Address: {booking.address}
                        </p>

                        <p className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                          Phone: {booking.phone}
                        </p>

                      </div>

                      <strong className="mt-5 block text-base text-maroon dark:text-[#e5b9ce]">
                        Rs. {Number(booking.price || 0).toLocaleString()}
                      </strong>

                      <span className="mt-3 inline-block rounded-full bg-[#eee7f1] px-4 py-2 text-xs font-bold text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
                        {booking.status}
                      </span>

                    </div>

                    {/* Update Status */}
                    <div className="flex flex-col gap-3 lg:w-56 lg:justify-center">

                      <label
                        htmlFor={`status-${booking.id}`}
                        className="text-sm font-semibold text-[#351323] dark:text-white"
                      >
                        Update Status
                      </label>

                      <select
                        id={`status-${booking.id}`}
                        value={booking.status}
                        onChange={(e) =>
                          updateStatus(booking.id, e.target.value)
                        }
                        className="w-full rounded-xl border border-[#e5dce1] bg-[#faf7f5] px-4 py-3 text-sm text-[#351323] outline-none transition focus:border-maroon focus:ring-2 focus:ring-[#501b32]/10 dark:border-[#51404a] dark:bg-[#211820] dark:text-white"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Completed">Completed</option>
                      </select>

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

export default AdminDashboard;
