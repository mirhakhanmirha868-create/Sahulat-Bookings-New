
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Award,
  Search,
  CalendarCheck,
  CheckCircle,
} from 'lucide-react';

import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';

function Home() {
  const popularServices = services.slice(0, 3);

  return (
    <div className="overflow-hidden">

      {/* Hero Section */}
      <section className="bg-[#faf7f5] dark:bg-[#211820]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24 lg:px-10">

          <div>
            <span className="inline-block rounded-full bg-[#eee7f1] px-4 py-2 text-xs font-bold tracking-widest text-maroon dark:bg-[#493443] dark:text-[#f0dce5]">
              YOUR HOME, OUR RESPONSIBILITY
            </span>

            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-[#351323] sm:text-5xl lg:text-6xl dark:text-white">
              Quality Home Services,
              <span className="block text-purple">
                Made Simple.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#81747d] dark:text-[#c2b5bd]">
              Find trusted professionals for your everyday home needs.
              From cleaning to repairs, Sahulat makes booking easy and reliable.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-3 rounded-xl bg-maroon px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
              >
                Explore Services
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center rounded-xl border border-[#d9cbd3] px-6 py-3.5 text-sm font-semibold text-maroon transition hover:bg-[#eee7f1] dark:border-[#51404a] dark:text-[#f0dce5] dark:hover:bg-[#392b35]"
              >
                Learn More
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-sm font-medium text-[#65545f] dark:text-[#d1c3cb]">
                <ShieldCheck size={20} className="text-purple" />
                Trusted Professionals
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-[#65545f] dark:text-[#d1c3cb]">
                <CheckCircle size={20} className="text-purple" />
                Easy Booking
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
                alt="Beautiful and comfortable home interior"
                className="h-[360px] w-full object-cover sm:h-[460px]"
              />
            </div>

            <div className="absolute -bottom-6 left-4 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-xl sm:left-8 sm:p-5 dark:bg-[#392b35]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493443] dark:text-[#f0dce5]">
                <Award size={25} />
              </div>

              <div>
                <strong className="text-sm text-[#351323] dark:text-white">
                  Reliable Services
                </strong>
                <p className="mt-1 text-xs text-[#81747d] dark:text-[#c2b5bd]">
                  For your everyday needs
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Popular Services */}
      <section className="bg-white px-6 py-20 lg:px-10 dark:bg-[#2b2029]">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold tracking-widest text-purple">
              WHAT WE OFFER
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-[#351323] sm:text-4xl dark:text-white">
              Our Popular Services
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
              Professional solutions for your home, all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {popularServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 rounded-xl bg-maroon px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
            >
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#faf7f5] px-6 py-20 lg:px-10 dark:bg-[#211820]">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold tracking-widest text-purple">
              WHY SAHULAT
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-[#351323] sm:text-4xl dark:text-white">
              Services You Can Count On
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
              We make finding and booking home services easier.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-[#eee7e8] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg dark:border-[#40323a] dark:bg-[#2b2029]">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493443] dark:text-[#f0dce5]">
                <ShieldCheck size={27} />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-[#351323] dark:text-white">
                Trusted Professionals
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
                Find service providers for your household needs.
              </p>
            </div>

            <div className="rounded-2xl border border-[#eee7e8] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg dark:border-[#40323a] dark:bg-[#2b2029]">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493443] dark:text-[#f0dce5]">
                <Clock size={27} />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-[#351323] dark:text-white">
                Save Your Time
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
                Explore services and submit bookings easily.
              </p>
            </div>

            <div className="rounded-2xl border border-[#eee7e8] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg dark:border-[#40323a] dark:bg-[#2b2029]">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#eee7f1] text-maroon dark:bg-[#493443] dark:text-[#f0dce5]">
                <Award size={27} />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-[#351323] dark:text-white">
                Quality Service
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
                Discover suitable services for your home.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white px-6 py-20 lg:px-10 dark:bg-[#2b2029]">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold tracking-widest text-purple">
              SIMPLE PROCESS
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-[#351323] sm:text-4xl dark:text-white">
              How It Works
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
              Get started with just three simple steps.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">

            <div className="rounded-2xl border border-[#eee7e8] p-7 dark:border-[#51404a]">
              <span className="text-sm font-bold tracking-widest text-purple">01</span>
              <Search size={30} className="mt-5 text-maroon dark:text-[#d4b4d0]" />
              <h3 className="mt-5 font-display text-xl font-semibold text-[#351323] dark:text-white">
                Choose a Service
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
                Browse our available home services.
              </p>
            </div>

            <div className="rounded-2xl border border-[#eee7e8] p-7 dark:border-[#51404a]">
              <span className="text-sm font-bold tracking-widest text-purple">02</span>
              <CalendarCheck size={30} className="mt-5 text-maroon dark:text-[#d4b4d0]" />
              <h3 className="mt-5 font-display text-xl font-semibold text-[#351323] dark:text-white">
                Book a Service
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
                Select your preferred date and time.
              </p>
            </div>

            <div className="rounded-2xl border border-[#eee7e8] p-7 dark:border-[#51404a]">
              <span className="text-sm font-bold tracking-widest text-purple">03</span>
              <CheckCircle size={30} className="mt-5 text-maroon dark:text-[#d4b4d0]" />
              <h3 className="mt-5 font-display text-xl font-semibold text-[#351323] dark:text-white">
                Get It Done
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
                Manage your booking through your dashboard.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-maroon px-6 py-20 text-center text-white lg:px-10">
        <div className="mx-auto max-w-3xl">
          <span className="text-xs font-bold tracking-[0.2em] text-[#d9c3d6]">
            MAKE LIFE EASIER
          </span>

          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            Ready to Find the Right Service?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#e1d3dc]">
            Explore our services and get started with Sahulat today.
          </p>

          <Link
            to="/services"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-maroon transition hover:bg-[#eee7f1]"
          >
            Explore Services
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
