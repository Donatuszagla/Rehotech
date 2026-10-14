import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaCheckCircle,
  FaShieldAlt,
  FaAward,
  FaHardHat,
  FaHandshake,
  FaLeaf,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from 'react-icons/fa';
import { ShieldCheck, Award } from 'lucide-react';

export const AboutParent: React.FC = () => {
  const whyChooseUs = [
    {
      title: 'Integrated Services',
      desc: 'A broad and versatile service offering across driver education, vehicle documentation, engineering, construction, and mining support.',
    },
    {
      title: 'Client-Centered Delivery',
      desc: 'Services structured around understanding and actively responding to individual and corporate client requirements.',
    },
    {
      title: 'Uncompromising Professionalism',
      desc: 'A firm commitment to professional conduct, ethical communication, and responsible service delivery.',
    },
    {
      title: 'Practical, Realistic Solutions',
      desc: 'Focus on efficient and realistic solutions aligned directly with client budgets, timelines, and statutory objectives.',
    },
    {
      title: 'Long-Term Relationships',
      desc: 'An emphasis on mutual trust, organizational accountability, and sustainable, enduring business partnerships.',
    },
  ];

  const industriesServed = [
    'Individuals and private clients',
    'Corporate organizations and enterprises',
    'Construction companies and contractors',
    'Mining companies and mining contractors',
    'Transport-related businesses and logistics fleets',
    'Property developers and estate planners',
    'Educational institutions and public organizations',
    'Investors, entrepreneurs and capital ventures',
  ];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Hero Banner */}
        <div className="bg-reho-navy-950 text-white rounded-card shadow-ambient-lg p-8 sm:p-14 mb-16 border border-slate-800 relative overflow-hidden">
          <div className="max-w-3xl relative z-10 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-reho-gold-400 bg-reho-gold-500/10 px-3 py-1 rounded-full border border-reho-gold-500/20 inline-block">
              Corporate Profile & Architecture
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight leading-tight">
              About Rehotech Ghana Limited
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Positioned to provide practical, reliable, and client-focused solutions for individuals, businesses, contractors, and institutions operating across Ghana.
            </p>
            <div className="pt-2 text-xs text-reho-gold-300 font-medium italic">
              “Engineering Progress · Driving Solutions · Building Futures”
            </div>
          </div>
        </div>

        {/* Company Overview & Vision / Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <div className="lg:col-span-7 bg-white rounded-card p-8 sm:p-10 border border-slate-200 shadow-ambient space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-reho-cobalt-600">
              01 • Company Overview
            </span>
            <h2 className="text-2xl font-bold text-reho-navy-900">
              Practical, Reliable & Client-Focused
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Rehotech Ghana Limited is an indigenous Ghanaian company providing professional services across vehicle documentation and driver licensing, consultation services, market evaluation, road and building construction, civil engineering works, and mining support services.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The company is positioned to respond to the expanding infrastructural and human capacity requirements of Ghana by executing services with technical capability, regulatory adherence, and integrity.
            </p>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-xs font-bold text-reho-navy-900 block mb-1">
                  Our Vision
                </span>
                <p className="text-xs text-slate-600">
                  To become a trusted and recognized Ghanaian company providing innovative, reliable, and professional solutions across engineering, construction, transportation-related services, and mining support.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-xs font-bold text-reho-navy-900 block mb-1">
                  Our Mission
                </span>
                <p className="text-xs text-slate-600">
                  To provide efficient, dependable, and customer-focused services through professionalism, technical capability, integrity, and a strong commitment to quality.
                </p>
              </div>
            </div>
          </div>

          {/* CEO Message Sidebar */}
          <div className="lg:col-span-5 bg-gradient-to-br from-reho-navy-950 to-reho-navy-900 text-white rounded-card p-8 sm:p-10 border border-slate-800 shadow-ambient-lg space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white p-1 mb-2">
              <img
                src="/logo.jpeg"
                alt="Rehotech Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-reho-gold-400 block">
              Leadership Spotlight
            </span>
            <h3 className="text-xl font-bold text-white">
              Message from the Founder/CEO
            </h3>
            <p className="text-xs text-slate-300 italic leading-relaxed">
              “At Rehotech Ghana Limited, our ambition is to build a company that clients can rely on for practical solutions, professional service, and lasting business relationships. We recognize that every client and project has unique requirements.”
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              “Our responsibility is therefore to understand those requirements, respond with appropriate solutions, and execute our services with professionalism, efficiency, and accountability.”
            </p>
            <div className="pt-4 border-t border-slate-800">
              <strong className="text-sm font-bold text-white block">Mr. Stephen Otoo</strong>
              <span className="text-xs text-slate-400">Founder & CEO, Rehotech Ghana Limited</span>
            </div>
          </div>
        </div>

        {/* HSEQ Framework */}
        <div className="bg-white rounded-card shadow-ambient border border-slate-200 p-8 sm:p-12 mb-20">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block mb-2">
              Corporate Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-reho-navy-900">
              Health, Safety, Environment & Quality (HSEQ)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Rehotech Ghana Limited recognizes the supreme importance of responsible working practices, particularly in driver education, civil engineering, construction, and mining-related operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl border border-slate-100 bg-slate-50/70 space-y-2">
              <FaShieldAlt className="text-reho-cobalt-600 text-xl" />
              <h4 className="font-bold text-sm text-slate-800">Safe Working Practices</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Promote safe operating procedures appropriate to the nature, environment, and scope of each assignment.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-100 bg-slate-50/70 space-y-2">
              <FaLeaf className="text-emerald-600 text-xl" />
              <h4 className="font-bold text-sm text-slate-800">Environmental Care</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Encourage responsible use of equipment, materials, and work sites, promoting environmental sustainability.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-100 bg-slate-50/70 space-y-2">
              <FaAward className="text-amber-500 text-xl" />
              <h4 className="font-bold text-sm text-slate-800">Quality Assurance</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Maintain continuous attention to quality, agreed client parameters, and statutory regulatory benchmarks.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us & Industries Served */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          <div className="bg-white rounded-card p-8 sm:p-10 border border-slate-200 shadow-ambient space-y-6">
            <h3 className="text-xl font-bold text-reho-navy-900">
              Why Choose Rehotech Ghana Limited
            </h3>
            <div className="space-y-4">
              {whyChooseUs.map((w, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-reho-cobalt-100 text-reho-cobalt-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{w.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-card p-8 sm:p-10 border border-slate-200 shadow-ambient space-y-6">
            <h3 className="text-xl font-bold text-reho-navy-900">
              Clients & Industries We Serve
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {industriesServed.map((ind, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 flex items-center space-x-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-reho-cobalt-600 shrink-0"></span>
                  <span>{ind}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 bg-reho-navy-950 p-5 rounded-xl text-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-reho-gold-400 block mb-1">
                Corporate Inquiries
              </span>
              <p className="text-xs text-slate-300 mb-3">
                For corporate driver training cohorts, civil project bids, or consultation engagements:
              </p>
              <div className="flex items-center space-x-4 text-xs font-bold">
                <a href="tel:0243744631" className="text-reho-gold-400 hover:underline">
                  024 374 4631
                </a>
                <span className="text-slate-600">•</span>
                <a href="mailto:info@rehotechgh.com" className="text-slate-300 hover:underline">
                  info@rehotechgh.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
