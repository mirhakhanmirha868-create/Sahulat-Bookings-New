
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

function Login() {
  const [form, setForm] = useState({
    email: '',
    password: '',
    role: 'customer',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });

    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setLoading(true);

    try {
      const result = await login(
        form.email,
        form.password,
        form.role
      );

      if (!result.success) {
        setError(result.message);
        return;
      }

      const dashboardPaths = {
        customer: '/customer-dashboard',
        provider: '/provider-dashboard',
        admin: '/admin-dashboard',
      };

      navigate(dashboardPaths[form.role] || '/');
    } catch (error) {
      setError('Something went wrong. Please try again.');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#faf7f5] px-5 py-14 dark:bg-[#211820]">

      <div className="w-full max-w-md">

        {/* Back to Home */}
        <Link
          to="/"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#81747d] hover:text-maroon dark:text-[#c2b5bd] dark:hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="rounded-2xl border border-[#eee7e8] bg-white p-6 shadow-sm sm:p-9 dark:border-[#40323a] dark:bg-[#2b2029]">

          {/* Heading */}
          <div className="mb-8 text-center">
            <Link
              to="/"
              className="font-display text-2xl font-bold text-maroon dark:text-[#f0dce5]"
            >
              SAHULAT<span className="text-purple">.</span>
            </Link>

            <h1 className="mt-6 font-display text-3xl font-bold text-[#351323] dark:text-white">
              Welcome Back
            </h1>

            <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
              Sign in to continue to your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#eee7e8] px-4 py-3 focus-within:border-purple dark:border-[#51404a]">
                <Mail size={19} className="shrink-0 text-[#81747d]" />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  className="w-full bg-transparent text-sm text-[#351323] outline-none placeholder:text-[#a3949c] dark:text-white"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#eee7e8] px-4 py-3 focus-within:border-purple dark:border-[#51404a]">
                <LockKeyhole size={19} className="shrink-0 text-[#81747d]" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full bg-transparent text-sm text-[#351323] outline-none placeholder:text-[#a3949c] dark:text-white [&::-ms-reveal]:hidden [&::-ms-clear]:hidden"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 text-[#81747d] hover:text-maroon dark:hover:text-white"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
                Login As
              </label>

              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#eee7e8] bg-white px-4 py-3 text-sm text-[#351323] outline-none focus:border-purple dark:border-[#51404a] dark:bg-[#2b2029] dark:text-white"
              >
                <option value="customer">Customer</option>
                <option value="provider">Service Provider</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {/* Error */}
            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-300">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-maroon px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-maroon-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>

          </form>

          {/* Signup Link */}
          <p className="mt-7 text-center text-sm text-[#81747d] dark:text-[#c2b5bd]">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="font-bold text-maroon hover:underline dark:text-[#e5b9ce]"
            >
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
