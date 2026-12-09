
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarDays,
  User,
  LogOut,
  Home,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menus = {
    customer: [
      { name: 'Dashboard', path: '/customer-dashboard', icon: LayoutDashboard },
      { name: 'My Bookings', path: '/my-bookings', icon: CalendarDays },
      { name: 'My Profile', path: '/profile', icon: User },
    ],
    provider: [
      { name: 'Dashboard', path: '/provider-dashboard', icon: LayoutDashboard },
    ],
    admin: [
      { name: 'Dashboard', path: '/admin-dashboard', icon: LayoutDashboard },
    ],
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const roleName = user?.role || 'customer';

  return (
    <div className="flex min-h-screen bg-[#faf7f5] dark:bg-[#211820]">

      {/* Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col border-r border-[#eee7e8] bg-white px-5 py-7 dark:border-[#40323a] dark:bg-[#2b2029]">

        <NavLink
          to="/"
          className="mb-10 font-display text-2xl font-bold text-maroon dark:text-[#f0dce5]"
        >
          SAHULAT<span className="text-purple">.</span>
        </NavLink>

        <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-[#a3949c]">
          {roleName} Panel
        </p>

        <nav className="flex flex-1 flex-col gap-2">
          {(menus[roleName] || []).map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#eee7f1] text-maroon dark:bg-[#493443] dark:text-[#f0dce5]'
                      : 'text-[#81747d] hover:bg-[#faf7f5] hover:text-maroon dark:text-[#c2b5bd] dark:hover:bg-[#392b35]'
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        {/* User */}
        <div className="border-t border-[#eee7e8] pt-5 dark:border-[#51404a]">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eee7f1] font-bold text-maroon dark:bg-[#493443] dark:text-[#f0dce5]">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#351323] dark:text-white">
                {user?.name || 'User'}
              </p>
              <p className="text-xs capitalize text-[#81747d] dark:text-[#b9aab3]">
                {roleName}
              </p>
            </div>
          </div>

          <NavLink
            to="/"
            className="mb-3 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#81747d] hover:bg-[#faf7f5] dark:text-[#c2b5bd] dark:hover:bg-[#392b35]"
          >
            <Home size={18} />
            Visit Website
          </NavLink>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-semibold text-red-700 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Dashboard Content */}
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
        <Outlet />
      </main>

    </div>
  );
}

export default DashboardLayout;
