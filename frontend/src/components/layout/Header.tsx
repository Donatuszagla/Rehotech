import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaPhone, FaWhatsapp } from 'react-icons/fa';

export const Header: React.FC = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isDrivingSchool = location.pathname.startsWith('/driving-school');

  // ── Top-level nav ──────────────────────────────────────────────────────
  const mainLinks = [
    { label: 'About', path: '/about' },
    { label: 'Our Businesses', path: '/businesses' },
    { label: 'Contact', path: '/contact' },
  ];

  // ── Driving School sub-nav ─────────────────────────────────────────────
  const dsLinks = [
    { label: 'Home', path: '/driving-school' },
    { label: 'Courses', path: '/driving-school/courses' },
    { label: 'Fees', path: '/driving-school/packages' },
    { label: 'How to Enroll', path: '/driving-school/enrollment-guide' },
    { label: 'FAQ', path: '/driving-school/faq' },
    { label: 'Student Portal', path: '/driving-school/portal' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* ── Top Notice Bar (Inspired by Stevens Driving School) ── */}
      <div className="bg-white border-b border-gray-100 py-1.5 px-4 text-center text-[11px] text-gray-500 hidden sm:block">
        <span className="font-semibold text-blue-700">Notice:</span> DVLA-Accredited Training in Accra &amp; Kumasi • Weekend &amp; Weekday Cohorts Open •{' '}
        <Link to="/driving-school/register" className="font-semibold text-blue-700 hover:underline">
          Enroll with 70% Deposit →
        </Link>
      </div>

      {/* ── Top bar: logo + phone ──────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/logo.jpeg" alt="Rehotech Logo" className="h-9 w-auto" />
          <div className="leading-tight">
            <div className="font-bold text-gray-900 text-sm">Rehotech Ghana Limited</div>
            <div className="text-xs text-gray-500">From Your First Drive to Every Turn in Life</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {mainLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={`text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                isActive(l.path)
                  ? 'text-blue-700 border-b-2 border-blue-700 pb-0.5 font-bold'
                  : 'text-gray-600 hover:text-blue-700'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+233243744631"
            className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-700 transition-all duration-200 hover:-translate-y-0.5"
          >
            <FaPhone className="text-xs" /> 024 374 4631
          </a>
          <Link
            to="/driving-school/register"
            className="bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2 rounded transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
          >
            Enroll Now
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-700 text-xl p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* ── Driving School sub-nav bar ─────────────────────────────────── */}
      {isDrivingSchool && (
        <div className="border-t border-b border-gray-100 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto">
            {dsLinks.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`text-xs font-semibold px-3 py-2.5 whitespace-nowrap transition-colors ${
                  isActive(l.path)
                    ? 'text-blue-700 border-b-2 border-blue-700 font-bold'
                    : 'text-gray-600 hover:text-blue-700'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ── Mobile menu ────────────────────────────────────────────────── */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-1">
          {mainLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              onClick={() => setOpen(false)}
              className={`block px-3 py-2 rounded text-sm font-medium ${
                isActive(l.path) ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {l.label}
            </Link>
          ))}
          {isDrivingSchool && (
            <>
              <div className="pt-2 pb-1 text-xs text-gray-400 uppercase tracking-wider px-3">
                Driving School
              </div>
              {dsLinks.map((l) => (
                <Link
                  key={l.path}
                  to={l.path}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2 rounded text-sm font-medium ${
                    isActive(l.path) ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </>
          )}
          <div className="pt-3 flex flex-col gap-2">
            <a
              href="tel:+233243744631"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700"
            >
              <FaPhone className="text-blue-700" /> 024 374 4631
            </a>
            <a
              href="https://wa.me/233243744631"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-green-700"
            >
              <FaWhatsapp /> WhatsApp Us
            </a>
            <Link
              to="/driving-school/register"
              onClick={() => setOpen(false)}
              className="bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded text-center"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
