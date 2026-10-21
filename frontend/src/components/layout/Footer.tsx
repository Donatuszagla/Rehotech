import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-10">

        {/* Column 1: Company & High-Fidelity Logo */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white p-1 rounded-lg shadow-sm border border-gray-700/50 inline-flex items-center justify-center shrink-0">
              <img src="/logo.jpeg" alt="Rehotech Logo" className="h-9 w-auto object-contain rounded" />
            </div>
            <div>
              <h4 className="font-extrabold text-base tracking-tight block">Rehotech Ghana Ltd</h4>
              <span className="text-[11px] text-gray-400 font-medium">One Partner • Multiple Solutions</span>
            </div>
          </div>
          <p className="text-xs text-blue-400 font-semibold mb-1 tracking-wide">
            From Your First Drive to Every Turn in Life
          </p>
          <p className="text-xs text-gray-400 leading-relaxed mb-5">
            Established in 2016. A Lifetime of Support — delivering specialised driver training, automotive care, accident claims assistance, mining support, and building construction.
          </p>
          <div className="space-y-2.5 text-sm">
            <a
              href="tel:+233243744631"
              className="group flex items-center gap-2.5 text-gray-300 hover:text-white transition-all duration-200 hover:translate-x-1"
            >
              <span className="w-7 h-7 rounded-full bg-gray-800 group-hover:bg-blue-600/30 flex items-center justify-center text-blue-400 group-hover:text-blue-300 transition-colors">
                <FaPhone className="text-xs" />
              </span>
              <span className="group-hover:text-blue-300 font-medium transition-colors">024 374 4631</span>
            </a>
            <a
              href="https://wa.me/233243744631"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 text-gray-300 hover:text-white transition-all duration-200 hover:translate-x-1"
            >
              <span className="w-7 h-7 rounded-full bg-gray-800 group-hover:bg-green-600/30 flex items-center justify-center text-green-400 group-hover:text-green-300 transition-colors">
                <FaWhatsapp className="text-sm" />
              </span>
              <span className="group-hover:text-green-300 font-medium transition-colors">WhatsApp Live Chat</span>
            </a>
            <a
              href="mailto:info@rehotechgh.com"
              className="group flex items-center gap-2.5 text-gray-300 hover:text-white transition-all duration-200 hover:translate-x-1"
            >
              <span className="w-7 h-7 rounded-full bg-gray-800 group-hover:bg-blue-600/30 flex items-center justify-center text-blue-400 group-hover:text-blue-300 transition-colors">
                <FaEnvelope className="text-xs" />
              </span>
              <span className="group-hover:text-blue-300 font-medium transition-colors">info@rehotechgh.com</span>
            </a>
          </div>
        </div>

        {/* Column 2: Driving School */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
            Driving School
          </h4>
          <ul className="space-y-2.5 text-sm">
            {[
              ['Overview', '/driving-school'],
              ['Courses & Syllabus', '/driving-school/courses'],
              ['Fees & Packages', '/driving-school/packages'],
              ['How to Enroll', '/driving-school/enrollment-guide'],
              ['FAQ & Support', '/driving-school/faq'],
              ['Student Portal', '/driving-school/portal'],
              ['Register Online', '/driving-school/register'],
            ].map(([label, path]) => (
              <li key={path}>
                <Link
                  to={path}
                  className="group inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-all duration-200 ease-out hover:translate-x-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  <span className="transition-colors duration-200 group-hover:font-medium">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Company Links + Campuses */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
            Company
          </h4>
          <ul className="space-y-2.5 text-sm mb-6">
            {[
              ['About Us', '/about'],
              ['Our Businesses', '/businesses'],
              ['Contact & Support', '/contact'],
            ].map(([label, path]) => (
              <li key={path}>
                <Link
                  to={path}
                  className="group inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-all duration-200 ease-out hover:translate-x-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  <span className="transition-colors duration-200 group-hover:font-medium">{label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <h4 className="font-bold text-xs uppercase tracking-wider mb-2.5 ">
            Active Campuses
          </h4>
          <div className="space-y-2 text-xs text-gray-400">
            <div className="flex items-start gap-2 group pro-subtle-lift p-1 rounded hover:bg-gray-800/50">
              <FaMapMarkerAlt className="text-blue-400 shrink-0 mt-0.5 text-xs group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-gray-200 transition-colors">Kumasi Campus (HQ &amp; KNUST Junction)</span>
            </div>
            <div className="flex items-start gap-2 group pro-subtle-lift p-1 rounded hover:bg-gray-800/50">
              <FaMapMarkerAlt className="text-blue-400 shrink-0 mt-0.5 text-xs group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-gray-200 transition-colors">Accra Campus (Ring Road Central &amp; East Legon)</span>
            </div>
            <div className="flex items-start gap-2 group pro-subtle-lift p-1 rounded hover:bg-gray-800/50">
              <FaMapMarkerAlt className="text-blue-400 shrink-0 mt-0.5 text-xs group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-gray-200 transition-colors">Takoradi / Cape Coast (Commercial Hub)</span>
            </div>
            <div className="flex items-start gap-2 group pro-subtle-lift p-1 rounded hover:bg-gray-800/50">
              <FaMapMarkerAlt className="text-blue-400 shrink-0 mt-0.5 text-xs group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-gray-200 transition-colors">Nkawkaw Campus (Eastern Corridor)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 py-4 px-4 sm:px-6 max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
        <div>
          © {new Date().getFullYear()} Rehotech Ghana Limited. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <Link to="/contact" className="hover:text-blue-400 transition-colors">
            Support Desk
          </Link>
          <span>•</span>
          <Link to="/driving-school/faq" className="hover:text-blue-400 transition-colors">
            Privacy &amp; Security Policy
          </Link>
          <span>•</span>
          <Link to="/admin" className="text-gray-400 hover:text-blue-400 font-semibold transition-colors flex items-center gap-1">
            Staff Portal
          </Link>
          <span>•</span>
          <span className="text-gray-600">Reg: DVLA-GH-RDS-049</span>
        </div>
      </div>
    </footer>
  );
};
