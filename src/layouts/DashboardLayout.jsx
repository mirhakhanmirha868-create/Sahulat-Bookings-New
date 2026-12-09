
import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

import {
  LayoutDashboard,
  CalendarDays,
  User,
  LogOut,
  Home,
  Menu,
  X,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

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

  const sidebarContent = (
    <>
      <NavLink
        to="/"
        onClick={() => setMenuOpen(false)}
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
              onClick={() => setMenuOpen(false)}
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
          onClick={() => setMenuOpen(false)}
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
    </>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#faf7f5] dark:bg-[#211820] md:flex-row">

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#eee7e8] bg-white px-5 py-4 dark:border-[#40323a] dark:bg-[#2b2029] md:hidden">

        <NavLink
          to="/"
          className="font-display text-2xl font-bold text-maroon dark:text-[#f0dce5]"
        >
          SAHULAT<span className="text-purple">.</span>
        </NavLink>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-maroon hover:bg-[#eee7f1] dark:text-white dark:hover:bg-[#493443]"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </header>

      {/* Mobile Overlay */}
      {menuOpen && (
        <button
          onClick={() => setMenuOpen(false)}
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-[#eee7e8] bg-white px-5 py-7 transition-transform duration-300 dark:border-[#40323a] dark:bg-[#2b2029] md:sticky md:top-0 md:z-auto md:h-screen md:w-64 md:max-w-none md:translate-x-0 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >

        {/* Mobile Close Button */}
        <div className="mb-6 flex justify-end md:hidden">
          <button
            onClick={() => setMenuOpen(false)}
            className="rounded-lg p-2 text-maroon dark:text-white"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        {sidebarContent}

      </aside>

      {/* Dashboard Content */}
      <main className="min-w-0 w-full flex-1 overflow-x-hidden p-4 sm:p-8 lg:p-10">
        <Outlet />
      </main>

    </div>
  );
}

export default DashboardLayout;
