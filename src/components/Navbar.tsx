import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/treatments', label: 'Treatments' },
  { to: '/dental-implants', label: 'Implants' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FAFBFC]/95 backdrop-blur-md border-b border-[#263442]/10">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D98] rounded-md py-1"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[#142B45] shrink-0"
          >
            <path
              d="M7.5 4.2C5.4 4.2 4 6.1 4 8.7c0 3.2 1.3 6.2 2.4 9.5.4 1.3 1.4 2.1 2.3 2.1.9 0 1.4-.9 1.8-2.4l.8-2.9c.2-.6.6-.9 1-.9s.8.3 1 .9l.8 2.9c.4 1.5.9 2.4 1.8 2.4.9 0 1.9-.8 2.3-2.1 1.1-3.3 2.4-6.3 2.4-9.5 0-2.6-1.4-4.5-3.5-4.5-1.5 0-2.6.8-3.6 1.3-.6.3-1.4.3-2 0-1-.5-2.1-1.3-3.6-1.3Z"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            <path
              d="M5.5 10.5c3.5 1.4 9.5-1.4 13 0"
              stroke="#2A9D98"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-[Manrope] text-lg font-bold tracking-tight text-[#142B45]">
            FLOSS Dental
          </span>
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#263442]/80"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#142B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D98] rounded-sm ${
                  isActive
                    ? 'text-[#142B45] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#2A9D98]'
                    : ''
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact#appointment-form"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#142B45] rounded-lg hover:bg-[#1d3b5c] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D98] focus-visible:ring-offset-2"
          >
            Book Appointment
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#142B45] hover:bg-[#F1F5F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D98]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAFBFC] border-b border-[#263442]/10 shadow-lg">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {[...NAV_LINKS, { to: '/gallery', label: 'Gallery' }].map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#F1F5F7] text-[#142B45] font-semibold'
                      : 'text-[#263442] hover:bg-[#F1F5F7]/70'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#263442]/10">
              <Link
                to="/contact#appointment-form"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-base font-semibold text-white bg-[#142B45] rounded-lg hover:bg-[#1d3b5c] transition-colors"
              >
                Book Appointment
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
