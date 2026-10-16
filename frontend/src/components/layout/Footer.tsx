import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">

        {/* Column 1: Company */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/logo.jpeg" alt="Rehotech Logo" className="h-8 w-auto brightness-0 invert" />
            <span className="font-bold text-white text-sm">Rehotech Ghana Ltd</span>
          </div>
          <p className="text-xs text-blue-400 font-semibold mb-1">
            From Your First Drive to Every Turn in Life
          </p>
          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            Established in 2016. One Partner. Multiple Solutions. A Lifetime of Support — delivering specialised driver training, automotive care, accident claims assistance, mining support, and building construction.
          </p>
          <div className="space-y-2 text-sm">
            <a href="tel:+233243744631" className="flex items-center gap-2 hover:text-white transition-colors">
              <FaPhone className="text-blue-400 text-xs shrink-0" /> 024 374 4631
            </a>
            <a href="https://wa.me/233243744631" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
              <FaWhatsapp className="text-green-400 text-sm shrink-0" /> WhatsApp
            </a>
            <a href="mailto:info@rehotechgh.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <FaEnvelope className="text-blue-400 text-xs shrink-0" /> info@rehotechgh.com
            </a>
          </div>
        </div>

        {/* Column 2: Driving School */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Driving School</h4>
          <ul className="space-y-2 text-sm">
            {[
              ['Overview', '/driving-school'],
              ['Courses', '/driving-school/courses'],
              ['Fees & Packages', '/driving-school/packages'],
              ['How to Enroll', '/driving-school/enrollment-guide'],
              ['FAQ', '/driving-school/faq'],
              ['Student Portal', '/driving-school/portal'],
              ['Register Now', '/driving-school/register'],
            ].map(([label, path]) => (
              <li key={path}>
                <Link to={path} className="hover:text-white transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Company Links + Location */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
          <ul className="space-y-2 text-sm mb-6">
            {[
              ['About Us', '/about'],
              ['Our Businesses', '/businesses'],
              ['Contact', '/contact'],
            ].map(([label, path]) => (
              <li key={path}>
                <Link to={path} className="hover:text-white transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
          <h4 className="text-white font-semibold text-sm mb-2">Locations</h4>
          <div className="space-y-1.5 text-sm text-gray-400">
            <div className="flex items-start gap-2">
              <FaMapMarkerAlt className="text-blue-400 shrink-0 mt-0.5 text-xs" />
              <span>Kumasi, Ashanti Region (HQ)</span>
            </div>
            <div className="flex items-start gap-2">
              <FaMapMarkerAlt className="text-blue-400 shrink-0 mt-0.5 text-xs" />
              <span>East Legon / UPSA Road, Accra</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Rehotech Ghana Limited. All rights reserved.
      </div>
    </footer>
  );
};
