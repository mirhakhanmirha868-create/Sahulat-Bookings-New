
import { Link } from 'react-router-dom';
import { Star, Clock, ArrowUpRight } from 'lucide-react';

function ServiceCard({ service }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-[#eee7e8] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-[#40323a] dark:bg-[#2b2029]">

      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-[#faf7f5] px-4 py-2 text-xs font-semibold text-maroon shadow-sm">
          {service.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">

        {/* Rating */}
        <div className="flex items-center gap-2 text-sm">
          <Star
            size={16}
            fill="currentColor"
            className="text-amber-500"
          />

          <span className="font-semibold text-[#351323] dark:text-white">
            {service.rating}
          </span>

          <span className="text-[#81747d] dark:text-[#b9aab3]">
            ({service.reviews} reviews)
          </span>
        </div>

        {/* Service Name */}
        <h3 className="mt-3 font-display text-xl font-semibold text-[#351323] dark:text-white">
          {service.name}
        </h3>

        {/* Description */}
        <p className="mt-2 min-h-12 text-sm leading-6 text-[#81747d] dark:text-[#c2b5bd]">
          {service.description}
        </p>

        {/* Duration Only */}
        <div className="mt-5 flex items-center gap-2 border-t border-[#eee7e8] pt-4 text-sm text-[#81747d] dark:border-[#51404a] dark:text-[#c2b5bd]">
          <Clock size={16} />
          {service.duration}
        </div>

        {/* View Details Button */}
        <Link
          to={`/services/${service.id}`}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-maroon px-4 py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark"
        >
          View Details
          <ArrowUpRight size={18} />
        </Link>

      </div>
    </div>
  );
}

export default ServiceCard;
