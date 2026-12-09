
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Star,
  Clock,
  CheckCircle,
  ArrowLeft,
  CalendarDays,
} from 'lucide-react';

import { services } from '../data/services';
import { useAuth } from '../context/AuthContext';

function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const service = services.find(
    (item) => item.id === Number(id)
  );

  if (!service) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center bg-[#faf7f5] px-5 text-center dark:bg-[#211820]">
        <h2 className="font-display text-3xl font-bold text-[#351323] dark:text-white">
          Service Not Found
        </h2>

        <Link
          to="/services"
          className="mt-6 rounded-xl bg-maroon px-6 py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark"
        >
          Back to Services
        </Link>
      </div>
    );
  }

  const handleBooking = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.role === 'customer') {
      navigate(`/booking/${service.id}`);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f5] px-5 py-12 dark:bg-[#211820] sm:px-8 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Back Button */}
        <Link
          to="/services"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#81747d] transition hover:text-maroon dark:text-[#c2b5bd] dark:hover:text-[#e5b9ce]"
        >
          <ArrowLeft size={18} />
          Back to Services
        </Link>

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">

          {/* Service Image */}
          <div className="overflow-hidden rounded-2xl bg-[#eee7f1]">
            <img
              src={service.image}
              alt={service.name}
              className="h-[300px] w-full object-cover sm:h-[430px] lg:h-[540px]"
            />
          </div>

          {/* Service Content */}
          <div className="py-2">

            <span className="inline-block rounded-full bg-[#eee7f1] px-4 py-2 text-xs font-bold uppercase tracking-wider text-maroon dark:bg-[#493444] dark:text-[#f0dce5]">
              {service.category}
            </span>

            <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-[#351323] sm:text-4xl lg:text-5xl dark:text-white">
              {service.name}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex items-center gap-2">
              <Star
                size={19}
                fill="currentColor"
                className="text-amber-500"
              />

              <strong className="text-sm text-[#351323] dark:text-white">
                {service.rating}
              </strong>

              <span className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                ({service.reviews} reviews)
              </span>
            </div>

            {/* Description */}
            <p className="mt-6 text-base leading-8 text-[#81747d] dark:text-[#c2b5bd]">
              {service.description}
            </p>

            {/* Price and Duration */}
            <div className="mt-8 grid gap-4 rounded-2xl border border-[#eee7e8] bg-white p-5 sm:grid-cols-2 sm:p-6 dark:border-[#40323a] dark:bg-[#2b2029]">

              <div>
                <span className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                  Starting Price
                </span>

                <h2 className="mt-2 font-display text-2xl font-bold text-maroon dark:text-[#e5b9ce]">
                  Rs. {service.price.toLocaleString()}
                </h2>
              </div>

              <div>
                <span className="text-sm text-[#81747d] dark:text-[#c2b5bd]">
                  Estimated Duration
                </span>

                <p className="mt-3 flex items-center gap-2 text-base font-semibold text-[#351323] dark:text-white">
                  <Clock size={18} className="text-purple" />
                  {service.duration}
                </p>
              </div>

            </div>

            {/* Features */}
            <div className="mt-8">

              <h3 className="font-display text-xl font-bold text-[#351323] dark:text-white">
                What's Included
              </h3>

              <div className="mt-5 space-y-4">

                {service.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle
                      size={19}
                      className="mt-0.5 shrink-0 text-purple"
                    />

                    <p className="text-sm leading-6 text-[#81747d] dark:text-[#c2b5bd]">
                      {feature}
                    </p>
                  </div>
                ))}

              </div>
            </div>

            {/* Booking Button */}
            <button
              className="mt-9 flex w-full items-center justify-center gap-3 rounded-xl bg-maroon px-6 py-4 text-sm font-bold text-white transition hover:bg-maroon-dark sm:w-auto"
              onClick={handleBooking}
            >
              <CalendarDays size={19} />
              Book This Service
            </button>

            {!user && (
              <p className="mt-4 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                Please login as a customer to book this service.
              </p>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceDetails;
