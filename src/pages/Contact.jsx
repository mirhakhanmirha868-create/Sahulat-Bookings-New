
import { useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Send,
  Clock,
} from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="bg-[#faf7f5] dark:bg-[#211820]">

      {/* Page Header */}
      <section className="bg-[#eee7f1] px-5 py-20 text-center dark:bg-[#30232d] sm:px-8 lg:py-24">

        <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
          GET IN TOUCH
        </span>

        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-[#351323] sm:text-5xl dark:text-white">
          We'd Love to Hear From You
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#81747d] dark:text-[#c2b5bd]">
          Have a question or need assistance?
          Send us a message and connect with Sahulat.
        </p>

      </section>

      {/* Contact Section */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">

        {/* Contact Information */}
        <div>

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
            CONTACT INFORMATION
          </span>

          <h2 className="mt-4 font-display text-3xl font-bold text-[#351323] sm:text-4xl dark:text-white">
            Let's Talk
          </h2>

          <p className="mt-5 max-w-lg text-base leading-8 text-[#81747d] dark:text-[#c2b5bd]">
            Reach out to us for questions, suggestions
            or assistance with our services.
          </p>

          <div className="mt-9 space-y-6">

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
                <MapPin size={21} />
              </div>

              <div>
                <h3 className="font-semibold text-[#351323] dark:text-white">
                  Our Location
                </h3>

                <p className="mt-1 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                  Karachi, Pakistan
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
                <Mail size={21} />
              </div>

              <div>
                <h3 className="font-semibold text-[#351323] dark:text-white">
                  Email Address
                </h3>

                <p className="mt-1 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                  support@sahulat.com
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
                <Phone size={21} />
              </div>

              <div>
                <h3 className="font-semibold text-[#351323] dark:text-white">
                  Phone Number
                </h3>

                <p className="mt-1 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                  +92 300 0000000
                </p>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
                <Clock size={21} />
              </div>

              <div>
                <h3 className="font-semibold text-[#351323] dark:text-white">
                  Working Hours
                </h3>

                <p className="mt-1 text-sm text-[#81747d] dark:text-[#c2b5bd]">
                  Monday - Saturday
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-[#eee7e8] bg-white p-6 shadow-sm sm:p-8 dark:border-[#40323a] dark:bg-[#2b2029]">

          <h2 className="font-display text-2xl font-bold text-[#351323] dark:text-white">
            Send Us a Message
          </h2>

          {submitted && (
            <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-800 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300">
              Thank you! Your message has been submitted.
              <br />
              Note: This is a frontend demo form.
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">

            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-[#eee7e8] bg-[#faf7f5] px-4 py-3.5 text-sm text-[#351323] outline-none transition focus:border-purple dark:border-[#51404a] dark:bg-[#211820] dark:text-white"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-[#eee7e8] bg-[#faf7f5] px-4 py-3.5 text-sm text-[#351323] outline-none transition focus:border-purple dark:border-[#51404a] dark:bg-[#211820] dark:text-white"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-[#eee7e8] bg-[#faf7f5] px-4 py-3.5 text-sm text-[#351323] outline-none transition focus:border-purple dark:border-[#51404a] dark:bg-[#211820] dark:text-white"
              />
            </div>

            {/* Message */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
                Your Message
              </label>

              <textarea
                name="message"
                placeholder="Write your message..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full resize-y rounded-xl border border-[#eee7e8] bg-[#faf7f5] px-4 py-3.5 text-sm text-[#351323] outline-none transition focus:border-purple dark:border-[#51404a] dark:bg-[#211820] dark:text-white"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-maroon px-6 py-4 text-sm font-bold text-white transition hover:bg-maroon-dark"
            >
              Send Message
              <Send size={18} />
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Contact;
