
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#faf7f5] px-5 py-16 dark:bg-[#211820]">

      <div className="mx-auto w-full max-w-xl text-center">

        {/* 404 */}
        <h1 className="font-display text-8xl font-bold tracking-tight text-maroon sm:text-9xl dark:text-[#e5b9ce]">
          404
        </h1>

        {/* Heading */}
        <h2 className="mt-5 font-display text-2xl font-bold text-[#351323] sm:text-3xl dark:text-white">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#81747d] dark:text-[#c2b5bd]">
          Sorry! The page you are looking for doesn't exist
          or may have been moved to another location.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">

          <Link
            to="/"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-maroon px-6 py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark sm:w-auto"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#d9cbd3] px-6 py-3 text-sm font-semibold text-maroon transition hover:bg-[#eee7f1] dark:border-[#51404a] dark:text-[#e5b9ce] dark:hover:bg-[#493444] sm:w-auto"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

        </div>

      </div>

    </div>
  );
}

export default NotFound;
