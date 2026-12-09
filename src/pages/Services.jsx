
import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';
import { categories } from '../data/categories';

function Services() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = services.filter((service) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      service.category === selectedCategory;

    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#faf7f5] dark:bg-[#211820]">

      {/* Page Heading */}
      <section className="bg-[#eee7f1] px-6 py-16 text-center dark:bg-[#392b35] sm:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="text-xs font-bold tracking-widest text-purple">
            OUR SERVICES
          </span>

          <h1 className="mt-4 font-display text-3xl font-bold text-[#351323] sm:text-5xl dark:text-white">
            Find the Right Service for Your Home
          </h1>

          <p className="mt-5 text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
            Explore professional home services and choose what you need.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">

        {/* Search Toolbar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex w-full items-center gap-3 rounded-xl border border-[#eee7e8] bg-white px-4 py-3 sm:max-w-md dark:border-[#51404a] dark:bg-[#2b2029]">
            <Search size={20} className="shrink-0 text-[#81747d]" />

            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full bg-transparent text-sm text-[#351323] outline-none placeholder:text-[#a3949c] dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-[#81747d] dark:text-[#c2b5bd]">
            <SlidersHorizontal size={18} />
            {filteredServices.length} Services Available
          </div>

        </div>

        {/* Category Filters */}
        <div className="mt-7 flex flex-wrap gap-3">

          <button
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              selectedCategory === 'All'
                ? 'bg-maroon text-white'
                : 'border border-[#eee7e8] bg-white text-[#81747d] hover:border-maroon hover:text-maroon dark:border-[#51404a] dark:bg-[#2b2029] dark:text-[#c2b5bd] dark:hover:text-white'
            }`}
            onClick={() => setSelectedCategory('All')}
          >
            All Services
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                selectedCategory === category.name
                  ? 'bg-maroon text-white'
                  : 'border border-[#eee7e8] bg-white text-[#81747d] hover:border-maroon hover:text-maroon dark:border-[#51404a] dark:bg-[#2b2029] dark:text-[#c2b5bd] dark:hover:text-white'
              }`}
              onClick={() => setSelectedCategory(category.name)}
            >
              {category.name}
            </button>
          ))}

        </div>

        {/* Service Cards */}
        {filteredServices.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-dashed border-[#d9cbd3] bg-white px-5 py-16 text-center dark:border-[#51404a] dark:bg-[#2b2029]">

            <Search size={38} className="mx-auto text-purple" />

            <h3 className="mt-5 font-display text-2xl font-semibold text-[#351323] dark:text-white">
              No Services Found
            </h3>

            <p className="mt-3 text-sm text-[#81747d] dark:text-[#c2b5bd]">
              Try another search or select a different category.
            </p>

            <button
              className="mt-6 rounded-xl bg-maroon px-6 py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
            >
              Clear Filters
            </button>

          </div>
        )}

      </section>
    </div>
  );
}

export default Services;
