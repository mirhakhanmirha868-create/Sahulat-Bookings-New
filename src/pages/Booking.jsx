
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  CalendarDays,
  Clock,
  MapPin,
  ArrowLeft,
} from 'lucide-react';

import { services } from '../data/services';
import { useAuth } from '../context/AuthContext';

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const selectedService = services.find(
    (service) => String(service.id) === String(id)
  );

  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    phone: '',
    notes: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedService) {
      setMessage('Service not found.');
      return;
    }

    const newBooking = {
      id: Date.now(),
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      price: selectedService.price,
      date: formData.date,
      time: formData.time,
      address: formData.address,
      phone: formData.phone,
      notes: formData.notes,
      userEmail: user?.email,
      customerName: user?.name,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    const allBookings = JSON.parse(
      localStorage.getItem('sahulatBookings') || '[]'
    );

    allBookings.push(newBooking);

    localStorage.setItem(
      'sahulatBookings',
      JSON.stringify(allBookings)
    );

    setMessage('Booking submitted successfully!');

    setTimeout(() => {
      navigate('/my-bookings');
    }, 1000);
  };

  if (!selectedService) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center bg-[#faf7f5] px-5 text-center dark:bg-[#211820]">

        <h2 className="font-display text-3xl font-bold text-[#351323] dark:text-white">
          Service Not Found
        </h2>

        <button
          onClick={() => navigate('/customer-dashboard')}
          className="mt-6 rounded-xl bg-maroon px-6 py-3 text-sm font-semibold text-white hover:bg-maroon-dark"
        >
          Back to Dashboard
        </button>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f5] px-5 py-12 dark:bg-[#211820] sm:px-8">

      <div className="mx-auto max-w-3xl">

        {/* Back Button */}
        <button
          onClick={() => navigate('/customer-dashboard')}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#81747d] transition hover:text-maroon dark:text-[#c2b5bd] dark:hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        {/* Heading */}
        <div className="mb-8">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
            SAHULAT BOOKINGS
          </p>

          <h1 className="mt-3 font-display text-3xl font-bold text-[#351323] sm:text-4xl dark:text-white">
            Book Your Service
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
            Enter your details to schedule your service.
          </p>

        </div>

        {/* Selected Service */}
        <div className="mb-7 rounded-2xl border border-[#eee7e8] bg-white p-6 dark:border-[#40323a] dark:bg-[#2b2029]">

          <p className="text-xs font-bold uppercase tracking-wider text-purple">
            Selected Service
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">

            <h2 className="font-display text-xl font-bold text-[#351323] dark:text-white">
              {selectedService.name}
            </h2>

            <strong className="text-lg text-maroon dark:text-[#e5b9ce]">
              Rs. {selectedService.price.toLocaleString()}
            </strong>

          </div>

        </div>

        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-[#eee7e8] bg-white p-6 shadow-sm sm:p-8 dark:border-[#40323a] dark:bg-[#2b2029]"
        >

          {/* Date */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#351323] dark:text-white">
              <CalendarDays size={17} className="text-purple" />
              Select Date
            </label>

            <input
              type="date"
              name="date"
              min={new Date().toISOString().split('T')[0]}
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-[#eee7e8] bg-[#faf7f5] px-4 py-3.5 text-sm text-[#351323] outline-none focus:border-purple dark:border-[#51404a] dark:bg-[#211820] dark:text-white"
            />
          </div>

          {/* Time */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#351323] dark:text-white">
              <Clock size={17} className="text-purple" />
              Select Time
            </label>

            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-[#eee7e8] bg-[#faf7f5] px-4 py-3.5 text-sm text-[#351323] outline-none focus:border-purple dark:border-[#51404a] dark:bg-[#211820] dark:text-white"
            />
          </div>

          {/* Address */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#351323] dark:text-white">
              <MapPin size={17} className="text-purple" />
              Complete Address
            </label>

            <textarea
              name="address"
              placeholder="Enter your complete address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full resize-y rounded-xl border border-[#eee7e8] bg-[#faf7f5] px-4 py-3.5 text-sm text-[#351323] outline-none focus:border-purple dark:border-[#51404a] dark:bg-[#211820] dark:text-white"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-[#eee7e8] bg-[#faf7f5] px-4 py-3.5 text-sm text-[#351323] outline-none focus:border-purple dark:border-[#51404a] dark:bg-[#211820] dark:text-white"
            />
          </div>

          {/* Additional Notes */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
              Additional Notes (Optional)
            </label>

            <textarea
              name="notes"
              placeholder="Any special instructions?"
              rows="3"
              value={formData.notes}
              onChange={handleChange}
              className="w-full resize-y rounded-xl border border-[#eee7e8] bg-[#faf7f5] px-4 py-3.5 text-sm text-[#351323] outline-none focus:border-purple dark:border-[#51404a] dark:bg-[#211820] dark:text-white"
            />
          </div>

          {/* Message */}
          {message && (
            <p className="rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700 dark:bg-green-950/30 dark:text-green-300">
              {message}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-xl bg-maroon px-6 py-4 text-sm font-bold text-white transition hover:bg-maroon-dark"
          >
            Confirm Booking
          </button>

        </form>

      </div>
    </div>
  );
}

export default Booking;
