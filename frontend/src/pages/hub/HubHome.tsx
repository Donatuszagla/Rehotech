import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaPhone, FaWhatsapp } from 'react-icons/fa';

const divisions = [
  {
    name: 'Driving School & Licensing',
    desc: 'DVLA-approved driver training, theory classes, and full licensing support.',
    status: 'Now Open',
    path: '/driving-school',
    active: true,
  },
  {
    name: 'Civil Engineering Works',
    desc: 'Structural engineering, drainage, foundations, and site development.',
    status: 'Coming Soon',
    path: '/businesses',
    active: false,
  },
  {
    name: 'Road & Building Construction',
    desc: 'Commercial buildings, residential projects, and road construction.',
    status: 'Coming Soon',
    path: '/businesses',
    active: false,
  },
  {
    name: 'Mining Support Services',
    desc: 'Logistics, equipment support, and safety services for mining sites.',
    status: 'Coming Soon',
    path: '/businesses',
    active: false,
  },
];

const whyUs = [
  'Licensed and DVLA-accredited institution',
  'Experienced, certified instructors',
  'Both manual and automatic training vehicles',
  'Online theory classes via Zoom',
  'Flexible payment plans available',
  'Offices in Kumasi and Accra',
];

export const HubHome: React.FC = () => {
  return (
    <div>
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="bg-blue-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-blue-200 text-sm font-medium mb-3 uppercase tracking-wide">
              Rehotech Ghana Limited
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-5">
              Engineering Progress.<br />Driving Solutions.<br />Building Futures.
            </h1>
            <p className="text-blue-100 text-base sm:text-lg mb-8 leading-relaxed">
              We are a Ghanaian company offering driving education, civil engineering, construction, and mining support services.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/driving-school"
                className="bg-white text-blue-700 font-semibold px-6 py-3 rounded hover:bg-blue-50 transition-colors"
              >
                Visit Driving School
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white font-semibold px-6 py-3 rounded hover:bg-blue-800 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Divisions ──────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">What We Do</h2>
          <p className="text-gray-500 mb-10">
            Rehotech operates across four business areas. Our driving school is currently open.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {divisions.map((d) => (
              <div
                key={d.name}
                className={`border rounded-lg p-5 ${
                  d.active ? 'border-blue-700' : 'border-gray-200'
                }`}
              >
                <span
                  className={`inline-block text-xs font-semibold px-2 py-0.5 rounded mb-3 ${
                    d.active
                      ? 'bg-blue-700 text-white'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {d.status}
                </span>
                <h3 className="font-bold text-gray-900 text-base mb-2">{d.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{d.desc}</p>
                {d.active && (
                  <Link
                    to={d.path}
                    className="text-sm font-semibold text-blue-700 hover:underline"
                  >
                    Learn more →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ─────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Why Choose Rehotech?
            </h2>
            <p className="text-gray-500 mb-6">
              We are committed to quality service and professional standards in everything we do.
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
          <div className="bg-blue-700 text-white rounded-lg p-8">
            <h3 className="text-xl font-bold mb-2">Ready to Start Driving?</h3>
            <p className="text-blue-100 text-sm mb-6">
              Our driving school is open in Accra and Kumasi. Register today and get your DVLA licence the right way.
            </p>
            <Link
              to="/driving-school/register"
              className="inline-block bg-white text-blue-700 font-semibold px-5 py-3 rounded hover:bg-blue-50 transition-colors w-full text-center"
            >
              Register Now
            </Link>
            <div className="mt-4 pt-4 border-t border-blue-600 flex flex-col gap-2 text-sm">
              <a href="tel:+233243744631" className="flex items-center gap-2 text-blue-100 hover:text-white">
                <FaPhone className="text-xs" /> 024 374 4631
              </a>
              <a href="https://wa.me/233243744631" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-100 hover:text-white">
                <FaWhatsapp /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Location strip ─────────────────────────────────────────── */}
      <section className="border-t border-gray-200 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <div>
            <span className="font-semibold text-gray-900">Kumasi (HQ):</span> Ashanti Region, Ghana
          </div>
          <div>
            <span className="font-semibold text-gray-900">Accra Office:</span> East Legon / UPSA Road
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
