import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaGraduationCap,
  FaBuilding,
  FaHardHat,
  FaTruck,
  FaChartLine,
} from 'react-icons/fa';
import { ShieldCheck, Award } from 'lucide-react';

export const Header: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [businessesDropdownOpen, setBusinessesDropdownOpen] = useState(false);

  const isDrivingSchoolSection = location.pathname.startsWith('/driving-school');

  const navLinks = [
    { label: 'About', path: '/about' },
    {
      label: 'Our Businesses',
      path: '/businesses',
      hasDropdown: true,
    },
    { label: 'News & Updates', path: '/news' },
    { label: 'Contact', path: '/contact' },
  ];

  const drivingSchoolSubLinks = [
    { label: 'Overview', path: '/driving-school' },
    { label: 'Courses', path: '/driving-school/courses' },
    { label: 'Packages & Fees', path: '/driving-school/packages' },
    { label: '5-Step Enrolment', path: '/driving-school/enrollment-guide' },
    { label: 'FAQ', path: '/driving-school/faq' },
    { label: 'Student Portal', path: '/driving-school/portal' },
  ];

  const businessDropdownItems = [
    {
      name: 'Rehotech Driving School & Licensing',
      slug: '/driving-school',
      icon: FaGraduationCap,
      status: 'Active Launch',
      accent: 'text-reho-cobalt-600 bg-reho-cobalt-50',
    },
    {
      name: 'Road & Building Construction',
      slug: '/businesses#construction',
      icon: FaBuilding,
      status: 'Coming Soon',
      accent: 'text-amber-600 bg-amber-50',
    },
    {
      name: 'Civil Engineering Works',
      slug: '/businesses#civil-engineering',
      icon: FaHardHat,
      status: 'Coming Soon',
      accent: 'text-sky-600 bg-sky-50',
    },
    {
      name: 'Mining Support Services',
      slug: '/businesses#mining-support',
      icon: FaTruck,
      status: 'Coming Soon',
      accent: 'text-yellow-600 bg-yellow-50',
    },
    {
      name: 'Market Evaluation & Consultation',
      slug: '/businesses#consultation',
      icon: FaChartLine,
      status: 'Coming Soon',
      accent: 'text-purple-600 bg-purple-50',
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm bg-white/95 backdrop-blur-md transition-all duration-200">
      {/* Top Corporate Strip */}
      <div className="bg-reho-navy-950 text-slate-300 text-xs py-1.5 px-4 sm:px-8 border-b border-reho-navy-900">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3 text-slate-400">
            <span className="flex items-center text-reho-gold-400 font-semibold tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> REHOTECH GHANA LIMITED
            </span>
            <span className="hidden md:inline text-slate-600">•</span>
            <span className="hidden md:inline italic text-slate-400">
              Engineering Progress · Driving Solutions · Building Futures
            </span>
          </div>

          <div className="flex items-center space-x-5 text-xs">
            <a
              href="tel:0243744631"
              className="flex items-center text-slate-300 hover:text-white transition-colors"
            >
              <FaPhoneAlt className="mr-1.5 text-reho-gold-400 text-[10px]" />
              <span className="font-medium">024 374 4631</span>
            </a>
            <a
              href="https://wa.me/233243744631?text=Hello%20Rehotech,%20I%20would%20like%20to%20enquire%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <FaWhatsapp className="mr-1.5 text-sm" />
              <span className="font-semibold">WhatsApp Desk</span>
            </a>
            <span className="hidden sm:inline-block text-slate-400">
              Kumasi & Accra, Ghana
            </span>
          </div>
        </div>
      </div>

      {/* Tier 1: Parent Hub Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Title */}
          <Link to="/" className="flex items-center space-x-3.5 group">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-900 border border-slate-700 p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <img
                src="/logo.jpeg"
                alt="Rehotech Ghana Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-extrabold tracking-tight text-reho-navy-900 group-hover:text-reho-cobalt-600 transition-colors">
                REHOTECH
              </span>
              <span className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Ghana Limited
              </span>
            </div>
          </Link>

          {/* Desktop Tier 1 Menu */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setBusinessesDropdownOpen(true)}
                    onMouseLeave={() => setBusinessesDropdownOpen(false)}
                  >
                    <button
                      className={`flex items-center px-3.5 py-2 rounded-btn text-sm font-semibold transition-colors ${isActive
                        ? 'text-reho-cobalt-600 bg-reho-cobalt-50/70'
                        : 'text-slate-700 hover:text-reho-cobalt-600 hover:bg-slate-50'
                        }`}
                      onClick={() =>
                        setBusinessesDropdownOpen(!businessesDropdownOpen)
                      }
                    >
                      {item.label}
                      <FaChevronDown className="ml-1.5 text-[10px] text-slate-400" />
                    </button>

                    {/* Dropdown Menu */}
                    {businessesDropdownOpen && (
                      <div className="absolute top-full left-0 w-80 bg-white rounded-card shadow-ambient-lg border border-slate-200/80 p-2 z-50 animate-in fade-in slide-in-from-top-2">
                        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                          Corporate Divisions & Verticals
                        </div>
                        <div className="mt-1 space-y-1">
                          {businessDropdownItems.map((b) => {
                            const Icon = b.icon;
                            return (
                              <Link
                                key={b.name}
                                to={b.slug}
                                onClick={() => setBusinessesDropdownOpen(false)}
                                className="flex items-start space-x-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors group/item"
                              >
                                <div
                                  className={`p-2 rounded-lg text-sm ${b.accent} mt-0.5`}
                                >
                                  <Icon />
                                </div>
                                <div className="flex-1">
                                  <div className="text-xs font-bold text-slate-900 group-hover/item:text-reho-cobalt-600">
                                    {b.name}
                                  </div>
                                  <span className="inline-block text-[10px] font-medium text-slate-500">
                                    {b.status}
                                  </span>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`px-3.5 py-2 rounded-btn text-sm font-semibold transition-colors ${isActive
                    ? 'text-reho-cobalt-600 bg-reho-cobalt-50/70'
                    : 'text-slate-700 hover:text-reho-cobalt-600 hover:bg-slate-50'
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: CTA & Mobile Toggle */}
          <div className="flex items-center space-x-3">
            <Link
              to="/driving-school/register"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-btn text-sm font-bold text-white bg-reho-cobalt-600 hover:bg-reho-cobalt-700 active:scale-95 shadow-sm transition-all"
            >
              <Award className="w-4 h-4 mr-1.5 text-reho-gold-300" />
              Enroll Today
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 text-slate-700 hover:text-reho-cobalt-600 hover:bg-slate-100 rounded-lg focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <FaTimes className="text-xl" />
              ) : (
                <FaBars className="text-xl" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Driving School Sub-Bar (Contextual when in /driving-school/*) */}
      {isDrivingSchoolSection && (
        <div className="bg-reho-navy-900 text-white border-t border-b border-reho-navy-800 shadow-inner">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex items-center justify-between h-12 overflow-x-auto no-scrollbar gap-4 text-xs font-semibold">
              <div className="flex items-center space-x-2 shrink-0">
                <span className="bg-reho-gold-500 text-reho-navy-950 font-bold px-2 py-0.5 rounded text-[10px] tracking-wide uppercase">
                  Division 01
                </span>
                <span className="font-bold text-white text-xs hidden sm:inline">
                  Driving School & Licensing
                </span>
              </div>

              <div className="flex items-center space-x-1 sm:space-x-3 shrink-0">
                {drivingSchoolSubLinks.map((sub) => {
                  const isCurrent = location.pathname === sub.path;
                  return (
                    <Link
                      key={sub.label}
                      to={sub.path}
                      className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${isCurrent
                        ? 'bg-reho-cobalt-600 text-white font-bold'
                        : 'text-slate-300 hover:text-white hover:bg-reho-navy-800'
                        }`}
                    >
                      {sub.label}
                    </Link>
                  );
                })}
              </div>

              <div className="shrink-0">
                <Link
                  to="/driving-school/register"
                  className="bg-reho-gold-500 hover:bg-reho-gold-400 text-reho-navy-950 px-3.5 py-1.5 rounded-md font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center"
                >
                  Register Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-4">
          <div className="space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100 hover:text-reho-cobalt-600"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 border-t border-slate-100">
              <div className="px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Driving School Pages
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-2">
                {drivingSchoolSubLinks.map((sub) => (
                  <Link
                    key={sub.label}
                    to={sub.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-md text-xs font-medium bg-slate-50 text-slate-700 hover:bg-reho-cobalt-50 hover:text-reho-cobalt-600"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 px-2 space-y-2">
              <Link
                to="/driving-school/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center py-3 bg-reho-cobalt-600 text-white rounded-btn font-bold text-sm shadow-md"
              >
                Register for Driving Course
              </Link>
              <a
                href="https://wa.me/233243744631"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center py-2.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-btn font-bold text-xs"
              >
                <FaWhatsapp className="mr-2 text-base text-emerald-600" /> WhatsApp
                Live Desk
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
