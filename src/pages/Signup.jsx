
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

function Signup() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'customer',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });

    setError('');
    setSuccess('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setSuccess('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const result = await signup(
        form.name,
        form.email,
        form.password,
        form.role
      );

      if (!result.success) {
        setError(result.message);
        return;
      }

      if (result.requiresEmailConfirmation) {
        setSuccess(result.message);
        return;
      }

      const dashboardPaths = {
        customer: '/customer-dashboard',
        provider: '/provider-dashboard',
      };

      navigate(dashboardPaths[form.role] || '/');
    } catch (error) {
      console.error('Signup error:', error);
      setError('Something went wrong. Please try again.');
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
              Create Account
            </h1>

            <p className="mt-2 text-sm text-[#81747d] dark:text-[#c2b5bd]">
              Join Sahulat and get started today.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
                Full Name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#eee7e8] px-4 py-3 focus-within:border-purple dark:border-[#51404a]">
                <User size={19} className="shrink-0 text-[#81747d]" />

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  className="w-full bg-transparent text-sm text-[#351323] outline-none placeholder:text-[#a3949c] dark:text-white"
                />
              </div>
            </div>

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
                  placeholder="Create a password"
                  required
                  autoComplete="new-password"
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

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
                Confirm Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#eee7e8] px-4 py-3 focus-within:border-purple dark:border-[#51404a]">
                <LockKeyhole size={19} className="shrink-0 text-[#81747d]" />

                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  autoComplete="new-password"
                  className="w-full bg-transparent text-sm text-[#351323] outline-none placeholder:text-[#a3949c] dark:text-white [&::-ms-reveal]:hidden [&::-ms-clear]:hidden"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="shrink-0 text-[#81747d] hover:text-maroon dark:hover:text-white"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#351323] dark:text-white">
                Register As
              </label>

              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#eee7e8] bg-white px-4 py-3 text-sm text-[#351323] outline-none focus:border-purple dark:border-[#51404a] dark:bg-[#2b2029] dark:text-white"
              >
                <option value="customer">Customer</option>
                <option value="provider">Service Provider</option>
              </select>
            </div>

            {/* Error */}
            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-300">
                {error}
              </p>
            )}

            {/* Success */}
            {success && (
              <p className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700 dark:bg-green-950/30 dark:text-green-300">
                {success}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-maroon px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-maroon-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

          </form>

          {/* Login Link */}
          <p className="mt-7 text-center text-sm text-[#81747d] dark:text-[#c2b5bd]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-maroon hover:underline dark:text-[#e5b9ce]"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;
