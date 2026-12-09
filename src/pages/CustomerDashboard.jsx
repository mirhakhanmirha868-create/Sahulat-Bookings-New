
import { useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  Clock,
  CheckCircle,
  ClipboardList,
  ArrowRight,
} from 'lucide-react';

import { services } from '../data/services';
import { useAuth } from '../context/AuthContext';

function CustomerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const allBookings = JSON.parse(
    localStorage.getItem('sahulatBookings') || '[]'
  );

  const myBookings = allBookings.filter(
    (booking) => booking.userEmail === user?.email
  );

  const pendingBookings = myBookings.filter(
    (booking) => booking.status === 'Pending'
  );

  const completedBookings = myBookings.filter(
    (booking) => booking.status === 'Completed'
  );

  return (
    <div className="min-h-screen bg-[#faf7f5] px-5 py-10 dark:bg-[#211820] sm:px-8 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Welcome */}
        <div className="mb-10">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
            CUSTOMER PANEL
          </p>

          <h1 className="mt-3 font-display text-3xl font-bold text-[#351323] sm:text-4xl dark:text-white">
            Welcome, {user?.name || 'Customer'}!
          </h1>

          <p className="mt-3 text-sm text-[#81747d] dark:text-[#c2b5bd]">
            Book services and manage your appointments easily.
          </p>

        </div>

        {/* Statistics */}
        <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="flex items-center gap-5 rounded-2xl border border-[#eee7e8] bg-white p-6 dark:border-[#40323a] dark:bg-[#2b2029]">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
              <ClipboardList size={25} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#351323] dark:text-white">
                {myBookings.length}
              </h3>

              <p className="mt-1 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Total Bookings
              </p>
            </div>

          </div>

          <div className="flex items-center gap-5 rounded-2xl border border-[#eee7e8] bg-white p-6 dark:border-[#40323a] dark:bg-[#2b2029]">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
              <Clock size={25} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#351323] dark:text-white">
                {pendingBookings.length}
              </h3>

              <p className="mt-1 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Pending Bookings
              </p>
            </div>

          </div>

          <div className="flex items-center gap-5 rounded-2xl border border-[#eee7e8] bg-white p-6 dark:border-[#40323a] dark:bg-[#2b2029]">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
              <CheckCircle size={25} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#351323] dark:text-white">
                {completedBookings.length}
              </h3>

              <p className="mt-1 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Completed Bookings
              </p>
            </div>

          </div>

        </div>

        {/* Services Section */}
        <section className="mb-14">

          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
                OUR SERVICES
              </p>

              <h2 className="mt-2 font-display text-2xl font-bold text-[#351323] sm:text-3xl dark:text-white">
                Book a Service
              </h2>

              <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Choose the service you need.
              </p>
            </div>

            <button
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-bold text-maroon transition hover:text-purple dark:text-[#e5b9ce]"
            >
              View All Services
              <ArrowRight size={16} />
            </button>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => (
              <div
                className="group overflow-hidden rounded-2xl border border-[#eee7e8] bg-white transition hover:-translate-y-1 hover:shadow-lg dark:border-[#40323a] dark:bg-[#2b2029]"
                key={service.id}
              >

                <div className="overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">

                  <h3 className="font-display text-xl font-bold text-[#351323] dark:text-white">
                    {service.name}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-[#81747d] dark:text-[#c2b5bd]">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#eee7e8] pt-4 dark:border-[#51404a]">

                    <strong className="text-base text-maroon dark:text-[#e5b9ce]">
                      Rs. {service.price.toLocaleString()}
                    </strong>

                    <button
                      onClick={() => navigate(`/booking/${service.id}`)}
                      className="rounded-lg bg-maroon px-4 py-2.5 text-xs font-bold text-white transition hover:bg-maroon-dark"
                    >
                      Book Now
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>

        </section>

        {/* Recent Bookings */}
        <section>

          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
                YOUR ACTIVITY
              </p>

              <h2 className="mt-2 font-display text-2xl font-bold text-[#351323] sm:text-3xl dark:text-white">
                Recent Bookings
              </h2>
            </div>

            <button
              onClick={() => navigate('/my-bookings')}
              className="inline-flex items-center gap-2 text-sm font-bold text-maroon transition hover:text-purple dark:text-[#e5b9ce]"
            >
              View All
              <ArrowRight size={16} />
            </button>

          </div>

          {myBookings.length === 0 ? (

            <div className="rounded-2xl border border-dashed border-[#d9cbd3] bg-white px-5 py-12 text-center dark:border-[#51404a] dark:bg-[#2b2029]">

              <CalendarDays
                size={38}
                className="mx-auto text-purple"
              />

              <h3 className="mt-4 font-display text-xl font-bold text-[#351323] dark:text-white">
                No Bookings Yet
              </h3>

              <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Your bookings will appear here.
              </p>

            </div>

          ) : (

            <div className="space-y-4">

              {myBookings.slice(-3).reverse().map((booking) => (
                <div
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#eee7e8] bg-white p-5 sm:flex-row sm:items-center dark:border-[#40323a] dark:bg-[#2b2029]"
                  key={booking.id}
                >

                  <div>
                    <h3 className="font-semibold text-[#351323] dark:text-white">
                      {booking.serviceName}
                    </h3>

                    <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                      {booking.date} at {booking.time}
                    </p>

                    <strong className="mt-2 block text-sm text-maroon dark:text-[#e5b9ce]">
                      Rs. {booking.price.toLocaleString()}
                    </strong>
                  </div>

                  <span className="w-fit rounded-full bg-[#eee7f1] px-4 py-2 text-xs font-bold text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
                    {booking.status}
                  </span>

                </div>
              ))}

            </div>

          )}

        </section>

      </div>
    </div>
  );
}

export default CustomerDashboard;
