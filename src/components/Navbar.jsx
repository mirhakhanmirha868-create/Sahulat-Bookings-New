
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Sun,
  Moon,
  LogOut,
  User,
  BriefcaseBusiness,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const dashboardLinks = [
    {
      name: 'Customer',
      path: '/customer-dashboard',
      icon: User,
    },
    {
      name: 'Provider',
      path: '/provider-dashboard',
      icon: BriefcaseBusiness,
    },
    {
      name: 'Admin',
      path: '/admin-dashboard',
      icon: ShieldCheck,
    },
  ];

  const linkStyle = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-maroon dark:text-[#e5b9ce]'
        : 'text-[#655761] hover:text-maroon dark:text-[#d0c3cb] dark:hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#eee7e8] bg-white/95 backdrop-blur-md dark:border-[#40323a] dark:bg-[#211820]/95">

      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 font-display text-2xl font-bold tracking-wide text-[#351323] dark:text-white"
          onClick={() => setMenuOpen(false)}
        >
          SAHULAT<span className="text-purple">.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}

          {/* Dashboard Links */}
          <div className="flex items-center gap-4 border-l border-[#eee7e8] pl-5 dark:border-[#51404a]">

            {dashboardLinks.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={linkStyle}
                >
                  <span className="flex items-center gap-1.5">
                    <Icon size={16} />
                    {link.name}
                  </span>
                </NavLink>
              );
            })}

          </div>

          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
            >
              <LogOut size={17} />
              Logout
            </button>
          ) : (
            <div className="flex items-center gap-4">

              <Link
                to="/login"
                className="text-sm font-semibold text-maroon transition hover:text-purple dark:text-[#e5b9ce]"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="rounded-lg bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
              >
                Sign Up
              </Link>

            </div>
          )}

        </nav>

        {/* Right Side Controls */}
        <div className="flex items-center gap-3">

          <button
            onClick={toggleTheme}
            aria-label="Change theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#eee7e8] text-[#501b32] transition hover:bg-[#eee7f1] dark:border-[#51404a] dark:text-[#e5b9ce] dark:hover:bg-[#493444]"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#eee7e8] text-[#501b32] transition hover:bg-[#eee7f1] lg:hidden dark:border-[#51404a] dark:text-white dark:hover:bg-[#493444]"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

        </div>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-[#eee7e8] bg-white px-5 py-5 lg:hidden dark:border-[#40323a] dark:bg-[#211820]">

          <div className="mx-auto flex max-w-7xl flex-col gap-5">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}

            {/* Mobile Dashboard Links */}
            <div className="flex flex-col gap-4 border-t border-[#eee7e8] pt-5 dark:border-[#40323a]">

              <p className="text-xs font-bold uppercase tracking-wider text-[#88719b]">
                Dashboards
              </p>

              {dashboardLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={linkStyle}
                  >
                    <span className="flex items-center gap-2">
                      <Icon size={18} />
                      {link.name} Dashboard
                    </span>
                  </NavLink>
                );
              })}

            </div>

            <div className="border-t border-[#eee7e8] pt-5 dark:border-[#40323a]">

              {user ? (
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-maroon px-5 py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              ) : (
                <div className="flex flex-col gap-3">

                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg border border-maroon px-5 py-3 text-center text-sm font-semibold text-maroon dark:border-[#e5b9ce] dark:text-[#e5b9ce]"
                  >
                    Login
                  </Link>

                  <Link
                    to="/signup"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg bg-maroon px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-maroon-dark"
                  >
                    Sign Up
                  </Link>

                </div>
              )}

            </div>

          </div>

        </nav>
      )}

    </header>
  );
}

export default Navbar;
