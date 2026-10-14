import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaCheckCircle,
} from 'react-icons/fa';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-reho-navy-950 text-slate-300 pt-16 pb-12 border-t border-reho-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-reho-navy-900">
          {/* Col 1 & 2: Corporate Brand & Leadership */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1 shadow-md">
                <img
                  src="/logo.jpeg"
                  alt="Rehotech Ghana Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-display font-extrabold text-white tracking-tight">
                  REHOTECH
                </span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-reho-gold-400">
                  Ghana Limited
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Rehotech Ghana Limited is a forward-looking Ghanaian enterprise delivering professional solutions across vehicle documentation, accredited driver training, civil engineering, construction, and mining support services.
            </p>

            <div className="bg-reho-navy-900/80 rounded-xl p-4 border border-reho-navy-800 text-xs space-y-1.5">
              <div className="text-reho-gold-400 font-bold uppercase tracking-wider text-[11px] flex items-center">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-reho-gold-400" />
                Corporate Philosophy
              </div>
              <p className="text-slate-300 italic">
                “Engineering Progress · Driving Solutions · Building Futures”
              </p>
              <div className="text-[11px] text-slate-400 pt-1">
                Founder & CEO: <strong className="text-white">Mr. Stephen Otoo</strong>
              </div>
            </div>

            {/* Mobile Money Notice */}
            <div className="pt-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Supported Mobile Payment Channels:
              </span>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded">
                  MTN MoMo
                </span>
                <span className="bg-red-500/20 text-red-300 border border-red-500/30 px-2.5 py-1 rounded">
                  Telecel Cash
                </span>
                <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2.5 py-1 rounded">
                  AT Money
                </span>
              </div>
            </div>
          </div>

          {/* Col 3: Division 1 - Driving School */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-reho-navy-800 pb-2">
              Driving School
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/driving-school" className="hover:text-reho-gold-400 transition-colors flex items-center">
                  Division Overview
                </Link>
              </li>
              <li>
                <Link to="/driving-school/courses" className="hover:text-reho-gold-400 transition-colors flex items-center">
                  Courses & Curriculum
                </Link>
              </li>
              <li>
                <Link to="/driving-school/packages" className="hover:text-reho-gold-400 transition-colors flex items-center">
                  Transparent Fee Tiers
                </Link>
              </li>
              <li>
                <Link to="/driving-school/enrollment-guide" className="hover:text-reho-gold-400 transition-colors flex items-center">
                  5-Step DVLA Pathway
                </Link>
              </li>
              <li>
                <Link to="/driving-school/faq" className="hover:text-reho-gold-400 transition-colors flex items-center">
                  Driving School FAQ
                </Link>
              </li>
              <li>
                <Link to="/driving-school/portal" className="text-reho-gold-400 font-bold hover:underline flex items-center">
                  Student Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate & Future Verticals */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-reho-navy-800 pb-2">
              Corporate & Divisions
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Rehotech
                </Link>
              </li>
              <li>
                <Link to="/businesses#construction" className="hover:text-white transition-colors">
                  Road & Building Construction
                </Link>
              </li>
              <li>
                <Link to="/businesses#civil-engineering" className="hover:text-white transition-colors">
                  Civil Engineering Works
                </Link>
              </li>
              <li>
                <Link to="/businesses#mining-support" className="hover:text-white transition-colors">
                  Mining Support Services
                </Link>
              </li>
              <li>
                <Link to="/businesses#consultation" className="hover:text-white transition-colors">
                  Market Evaluation & Consulting
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-white transition-colors">
                  News, Updates & Safety Tips
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact & Regional Offices */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-reho-navy-800 pb-2">
              Contact & Locations
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start space-x-2.5">
                <FaMapMarkerAlt className="text-reho-gold-400 mt-1 shrink-0 text-sm" />
                <div>
                  <strong className="text-slate-200 block">Headquarters:</strong>
                  <span>Kumasi, Ashanti Region, Ghana</span>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <FaMapMarkerAlt className="text-reho-cobalt-400 mt-1 shrink-0 text-sm" />
                <div>
                  <strong className="text-slate-200 block">Accra Training Hub:</strong>
                  <span>East Legon (Opposite UPSA), Greater Accra</span>
                </div>
              </div>

              <div className="flex items-center space-x-2.5 pt-1">
                <FaPhoneAlt className="text-reho-gold-400 shrink-0" />
                <a href="tel:0243744631" className="text-white font-semibold hover:underline">
                  024 374 4631
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <FaWhatsapp className="text-emerald-400 shrink-0 text-sm" />
                <a
                  href="https://wa.me/233243744631"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 font-semibold hover:underline"
                >
                  +233 24 374 4631
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <FaEnvelope className="text-slate-400 shrink-0" />
                <a href="mailto:info@rehotechgh.com" className="text-slate-300 hover:underline">
                  info@rehotechgh.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex items-center space-x-2">
            <FaCheckCircle className="text-emerald-400" />
            <span>
              Operating in compliance with DVLA and statutory enterprise standards of Ghana.
            </span>
          </div>

          <div>
            &copy; {new Date().getFullYear()} REHOTECH Ghana Limited. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
