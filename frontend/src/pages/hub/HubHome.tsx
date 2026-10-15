import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaPhone, FaWhatsapp, FaArrowRight } from 'react-icons/fa';

const divisions = [
  {
    name: 'Driving School & Licensing',
    desc: 'DVLA-approved driver training, theory classes, and full licensing support.',
    status: 'Now Open',
    path: '/driving-school',
    image: '/images/hero-lesson.jpg',
    active: true,
  },
  {
    name: 'Civil Engineering Works',
    desc: 'Structural engineering, drainage, foundations, and site development.',
    status: 'Coming Soon',
    path: '/businesses',
    image: '/images/construction.jpg',
    active: false,
  },
  {
    name: 'Road & Building Construction',
    desc: 'Commercial buildings, residential turnkey builds, and asphalt paving.',
    status: 'Coming Soon',
    path: '/businesses',
    image: '/images/parallax-fleet.jpg',
    active: false,
  },
  {
    name: 'Mining Support Services',
    desc: 'Logistics, heavy equipment support, and specialized contractor operations.',
    status: 'Coming Soon',
    path: '/businesses',
    image: '/images/in-car.jpg',
    active: false,
  },
];

const whyUs = [
  'Licensed and DVLA-accredited driving institution',
  'Experienced, certified driving instructors',
  'Modern fleet of dual-control training vehicles',
  'Online theory classes via Zoom and physical sessions',
  'Flexible payment plans with Ghana Mobile Money',
  'Convenient offices in Kumasi and Accra',
];

export const HubHome: React.FC = () => {
  return (
    <div>
      {/* ── 1. HERO WITH ANIMATED BACKGROUND PHOTO ─────────────────────── */}
      <section className="relative min-h-[500px] sm:min-h-[560px] overflow-hidden bg-gray-900 text-white flex items-center">
        {/* Background photo with Ken Burns motion */}
        <div
          className="absolute inset-0 bg-cover bg-center animate-kenburns"
          style={{ backgroundImage: "url('/images/parallax-fleet.jpg')" }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/85 to-blue-900/70" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <span className="inline-block bg-blue-700 text-white text-xs font-bold px-3 py-1 rounded mb-3 uppercase tracking-wider">
              Rehotech Ghana Limited
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-5 drop-shadow-sm">
              Engineering Progress.<br />Driving Solutions.<br />Building Futures.
            </h1>
            <p className="text-blue-100 text-base sm:text-lg mb-8 leading-relaxed drop-shadow">
              A Ghanaian corporate enterprise offering accredited driving education, civil engineering, construction, and mining support services.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/driving-school"
                className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded transition shadow-md"
              >
                Visit Driving School
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 hover:bg-white/20 border border-white/40 text-white font-semibold px-6 py-3 rounded transition backdrop-blur-sm"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WHAT WE DO: VISUAL BUSINESS VERTICALS ───────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
              Operating Divisions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">What We Do</h2>
            <p className="text-gray-500 text-sm mt-1">
              Rehotech operates across multiple business verticals. Division 1 (Driving School) is actively enrolling students today.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {divisions.map((d) => (
              <div
                key={d.name}
                className={`border rounded-lg overflow-hidden flex flex-col justify-between transition hover:shadow-md ${
                  d.active ? 'border-blue-700 ring-2 ring-blue-700/10' : 'border-gray-200'
                }`}
              >
                {/* Photo Header */}
                <div className="h-40 overflow-hidden relative">
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span
                    className={`absolute top-3 left-3 text-[11px] font-bold px-2 py-0.5 rounded shadow-sm ${
                      d.active ? 'bg-blue-700 text-white' : 'bg-gray-900/80 text-white'
                    }`}
                  >
                    {d.status}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-2">{d.name}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed mb-4">{d.desc}</p>
                  </div>

                  <div>
                    {d.active ? (
                      <Link
                        to={d.path}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800"
                      >
                        Enter Driving School <FaArrowRight className="text-[10px]" />
                      </Link>
                    ) : (
                      <Link
                        to={d.path}
                        className="text-xs text-gray-400 hover:text-blue-700"
                      >
                        Learn more →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. PARALLAX FIXED-BACKGROUND STRIP (STEP AHEAD STYLE) ───────── */}
      <section
        className="parallax-bg relative py-20 text-white my-6"
        style={{ backgroundImage: "url('/images/construction.jpg')" }}
      >
        <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-3">
            Committed to Quality, Safety & National Standards
          </h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto mb-8">
            From educating the next generation of safe drivers to executing strategic infrastructure works, Rehotech delivers reliable results aligned with client needs.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/driving-school/register"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded text-sm transition shadow-lg"
            >
              Enroll in Driving School
            </Link>
            <Link
              to="/about"
              className="bg-white/10 hover:bg-white/20 border border-white/40 text-white font-semibold px-6 py-3 rounded text-sm transition"
            >
              About Company
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. WHY CHOOSE REHOTECH & CTA ───────────────────────────────── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Why Choose Rehotech?
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              We are committed to quality service, ethical communication, and professional execution.
            </p>
            <ul className="space-y-3">
              {whyUs.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                  <FaCheckCircle className="text-blue-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-700 text-white rounded-lg p-8 shadow-md">
            <h3 className="text-xl font-bold mb-2">Ready to Start Driving?</h3>
            <p className="text-blue-100 text-sm mb-6 leading-relaxed">
              Our driving school is open in Accra and Kumasi. Register today and get your DVLA license the right way.
            </p>
            <Link
              to="/driving-school/register"
              className="inline-block bg-white text-blue-700 font-bold px-5 py-3 rounded hover:bg-blue-50 transition-colors w-full text-center text-sm shadow-sm"
            >
              Register Now
            </Link>
            <div className="mt-4 pt-4 border-t border-blue-600 flex flex-col gap-2 text-xs">
              <a href="tel:+233243744631" className="flex items-center gap-2 text-blue-100 hover:text-white">
                <FaPhone className="text-xs" /> 024 374 4631
              </a>
              <a href="https://wa.me/233243744631" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-100 hover:text-white">
                <FaWhatsapp className="text-sm" /> Chat on WhatsApp (+233 24 374 4631)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. LOCATION STRIP ─────────────────────────────────────────── */}
      <section className="border-t border-gray-200 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <div>
            <span className="font-semibold text-gray-900">Kumasi (HQ):</span> Ahodwo / Danyame Road, Ashanti Region
          </div>
          <div>
            <span className="font-semibold text-gray-900">Accra Office:</span> East Legon / UPSA Road, Greater Accra
          </div>
          <div>
            <span className="font-semibold text-gray-900">Email:</span>{' '}
            <a href="mailto:info@rehotechgh.com" className="text-blue-700 hover:underline">
              info@rehotechgh.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
