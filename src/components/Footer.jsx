
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-[#351323] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">

        {/* About */}
        <div>
          <Link to="/" className="font-display text-2xl font-bold tracking-wide">
            SAHULAT<span className="text-[#b99bc7]">.</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-[#d8cbd2]">
            Making everyday home services simple, reliable and accessible.
            Find trusted professionals for your daily needs.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a href="#facebook" aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-sm font-bold transition hover:bg-white hover:text-[#351323]">
              f
            </a>
            <a href="#instagram" aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-lg transition hover:bg-white hover:text-[#351323]">
              ◎
            </a>
            <a href="#linkedin" aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-xs font-bold transition hover:bg-white hover:text-[#351323]">
              in
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 font-display text-lg font-semibold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-[#d8cbd2]">
            <Link className="transition hover:text-white" to="/">Home</Link>
            <Link className="transition hover:text-white" to="/services">Services</Link>
            <Link className="transition hover:text-white" to="/about">About Us</Link>
            <Link className="transition hover:text-white" to="/contact">Contact</Link>
          </div>
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-5 font-display text-lg font-semibold">Account</h3>
          <div className="flex flex-col gap-3 text-sm text-[#d8cbd2]">
            <Link className="transition hover:text-white" to="/login">Login</Link>
            <Link className="transition hover:text-white" to="/signup">Create Account</Link>
            <Link className="transition hover:text-white" to="/services">Book a Service</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 font-display text-lg font-semibold">Contact Us</h3>
          <div className="flex flex-col gap-4 text-sm text-[#d8cbd2]">
            <p className="flex items-center gap-3">
              <MapPin size={17} className="shrink-0 text-[#c4a6d1]" />
              Karachi, Pakistan
            </p>
            <p className="flex items-center gap-3">
              <Mail size={17} className="shrink-0 text-[#c4a6d1]" />
              support@sahulat.com
            </p>
            <p className="flex items-center gap-3">
              <Phone size={17} className="shrink-0 text-[#c4a6d1]" />
              +92 300 0000000
            </p>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-5 text-xs text-[#cbbbc5] sm:flex-row lg:px-10">
          <p>© 2026 Sahulat. All rights reserved.</p>
          <p>Designed to make life easier.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
