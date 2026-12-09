
import { useNavigate } from 'react-router-dom';
import { User, Mail, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Profile() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-3xl">

      <button
        onClick={() => navigate('/customer-dashboard')}
        className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#81747d] transition hover:text-maroon dark:text-[#c2b5bd] dark:hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to Dashboard
      </button>

      <div className="mb-8">
        <p className="text-xs font-bold tracking-widest text-purple">
          ACCOUNT SETTINGS
        </p>

        <h1 className="mt-2 font-display text-3xl font-bold text-[#351323] dark:text-white">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
          View your account information.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#eee7e8] bg-white shadow-sm dark:border-[#40323a] dark:bg-[#2b2029]">

        <div className="bg-[#eee7f1] px-6 py-10 text-center dark:bg-[#392b35]">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-maroon font-display text-3xl font-bold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>

          <h2 className="mt-4 font-display text-2xl font-semibold text-[#351323] dark:text-white">
            {user?.name || 'User'}
          </h2>

          <p className="mt-1 text-sm capitalize text-[#81747d] dark:text-[#c2b5bd]">
            {user?.role || 'Customer'}
          </p>
        </div>

        <div className="space-y-5 p-6 sm:p-8">

          <div className="flex items-center gap-4 rounded-xl border border-[#eee7e8] p-4 dark:border-[#51404a]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eee7f1] text-maroon dark:bg-[#493443] dark:text-[#f0dce5]">
              <User size={21} />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-[#81747d] dark:text-[#b9aab3]">
                Full Name
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-[#351323] dark:text-white">
                {user?.name || 'Not available'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-[#eee7e8] p-4 dark:border-[#51404a]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eee7f1] text-maroon dark:bg-[#493443] dark:text-[#f0dce5]">
              <Mail size={21} />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-[#81747d] dark:text-[#b9aab3]">
                Email Address
              </p>
              <p className="mt-1 break-all text-sm font-semibold text-[#351323] dark:text-white">
                {user?.email || 'Not available'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-[#eee7e8] p-4 dark:border-[#51404a]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eee7f1] text-maroon dark:bg-[#493443] dark:text-[#f0dce5]">
              <ShieldCheck size={21} />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-[#81747d] dark:text-[#b9aab3]">
                Account Role
              </p>
              <p className="mt-1 text-sm font-semibold capitalize text-[#351323] dark:text-white">
                {user?.role || 'Customer'}
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Profile;

