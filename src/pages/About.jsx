
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  HeartHandshake,
  Target,
  Users,
  ArrowRight,
} from 'lucide-react';

function About() {
  return (
    <div className="bg-[#faf7f5] dark:bg-[#211820]">

      {/* Page Header */}
      <section className="bg-[#eee7f1] px-5 py-20 text-center dark:bg-[#30232d] sm:px-8 lg:py-24">

        <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
          ABOUT SAHULAT
        </span>

        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-[#351323] sm:text-5xl lg:text-6xl dark:text-white">
          Making Everyday Life Easier
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#81747d] dark:text-[#c2b5bd]">
          We connect people with convenient home services
          through a simple and reliable booking experience.
        </p>

      </section>

      {/* About Introduction */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">

        <div className="overflow-hidden rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
            alt="Comfortable modern home interior"
            className="h-[300px] w-full object-cover sm:h-[430px]"
          />
        </div>

        <div>

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
            WHO WE ARE
          </span>

          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#351323] sm:text-4xl dark:text-white">
            Your Everyday Home Service Partner
          </h2>

          <p className="mt-6 text-base leading-8 text-[#81747d] dark:text-[#c2b5bd]">
            Sahulat is a home service booking platform designed
            to make everyday household tasks easier.
          </p>

          <p className="mt-4 text-base leading-8 text-[#81747d] dark:text-[#c2b5bd]">
            Our goal is to help customers discover available
            services, connect with service providers and manage
            their bookings in one convenient place.
          </p>

          <Link
            to="/services"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-maroon px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
          >
            Explore Our Services
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      {/* Mission and Vision */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-24 dark:bg-[#292029]">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple">
              OUR PURPOSE
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold text-[#351323] sm:text-4xl dark:text-white">
              What Drives Us
            </h2>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {/* Mission */}
            <div className="rounded-2xl border border-[#eee7e8] bg-[#faf7f5] p-7 transition hover:-translate-y-1 hover:shadow-lg dark:border-[#40323a] dark:bg-[#332631]">

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
                <Target size={28} />
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-[#351323] dark:text-white">
                Our Mission
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
                To make finding and booking home services
                simple and accessible for everyone.
              </p>

            </div>

            {/* Vision */}
            <div className="rounded-2xl border border-[#eee7e8] bg-[#faf7f5] p-7 transition hover:-translate-y-1 hover:shadow-lg dark:border-[#40323a] dark:bg-[#332631]">

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
                <HeartHandshake size={28} />
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-[#351323] dark:text-white">
                Our Vision
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
                To build a reliable platform that connects
                customers with service professionals.
              </p>

            </div>

            {/* Values */}
            <div className="rounded-2xl border border-[#eee7e8] bg-[#faf7f5] p-7 transition hover:-translate-y-1 hover:shadow-lg dark:border-[#40323a] dark:bg-[#332631]">

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493444] dark:text-[#e5b9ce]">
                <ShieldCheck size={28} />
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-[#351323] dark:text-white">
                Our Values
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
                Convenience, transparency, trust and
                quality are at the heart of Sahulat.
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-maroon px-5 py-20 text-center text-white sm:px-8 lg:py-24">

        <div className="mx-auto max-w-3xl">

          <Users size={42} className="mx-auto text-[#e5b9ce]" />

          <h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-4xl">
            Let's Make Life More Convenient
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Discover services that make taking care
            of your home easier.
          </p>

          <Link
            to="/services"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-maroon transition hover:bg-[#eee7f1]"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </div>
  );
}

export default About;
