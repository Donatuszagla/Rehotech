import React from 'react';
import { Link } from 'react-router-dom';
import { LicensingProcessSteps } from '../../components/shared/LicensingProcessSteps';
import {
  FaIdCard,
  FaFileAlt,
  FaEye,
  FaCheckCircle,
  FaCalendarAlt,
  FaArrowRight,
  FaPhoneAlt,
  FaWhatsapp,
} from 'react-icons/fa';
import { ShieldCheck, Award } from 'lucide-react';

export const EnrollmentGuide: React.FC = () => {
  const requirements = [
    {
      title: 'Valid Ghana Card / National ID',
      desc: 'All applicants must present an authentic Ghana Card or valid passport for DVLA biometric identity registration.',
      icon: FaIdCard,
    },
    {
      title: 'Age Eligibility (18+ Years)',
      desc: 'Applicants for Class B private vehicle licences must be at least 18 years of age at the time of registration.',
      icon: FaCheckCircle,
    },
    {
      title: 'Certified Medical Eye Testing',
      desc: 'Conducted directly through Rehotech or an approved optometry partner to certify visual acuity for safe driving.',
      icon: FaEye,
    },
    {
      title: 'Mandatory Theory Class Completion',
      desc: 'All applicants, including those with prior informal driving experience, must attend theory modules before the written exam.',
      icon: FaFileAlt,
    },
  ];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-reho-cobalt-600 bg-reho-cobalt-50 px-3 py-1 rounded-full border border-reho-cobalt-200 inline-block mb-3">
            Step-by-Step Enrolment Guide
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-reho-navy-900 tracking-tight">
            How to Enroll & Obtain Your License
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Everything you need to know about documentation, eligibility criteria, schedule flexibility, and the official examination roadmap.
          </p>
        </div>

        {/* Requirements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {requirements.map((req, idx) => {
            const Icon = req.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-card p-6 border border-slate-200 shadow-ambient"
              >
                <div className="w-12 h-12 rounded-xl bg-reho-cobalt-50 text-reho-cobalt-600 flex items-center justify-center text-xl mb-4">
                  <Icon />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {req.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {req.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* 5-Step Process */}
        <div className="rounded-card overflow-hidden mb-16">
          <LicensingProcessSteps />
        </div>

        {/* Timetable and Cohort Options */}
        <div className="bg-white rounded-card shadow-ambient border border-slate-200 p-8 sm:p-10 mb-12">
          <h3 className="text-xl font-bold text-reho-navy-900 mb-6 flex items-center">
            <FaCalendarAlt className="mr-2.5 text-reho-cobalt-600" />
            Training Schedules & Cohort Formats
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50">
              <span className="text-[11px] font-bold uppercase tracking-wider text-reho-cobalt-600">
                Format A
              </span>
              <h4 className="font-bold text-sm text-slate-900 mt-1 mb-2">
                Weekend Professional Cohort
              </h4>
              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                Theory on weekday evenings via Zoom (7:30 PM - 9:00 PM) + Practical wheel training on Saturdays and Sundays.
              </p>
              <span className="text-[11px] font-semibold text-slate-500">
                Duration: 4 to 6 Weeks
              </span>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
                Format B
              </span>
              <h4 className="font-bold text-sm text-slate-900 mt-1 mb-2">
                Weekday Intensive Track
              </h4>
              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                Daily morning or late afternoon practical wheel sessions (Monday to Thursday). Best for learners with prompt deadlines.
              </p>
              <span className="text-[11px] font-semibold text-slate-500">
                Duration: 2 to 3 Weeks
              </span>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                Format C
              </span>
              <h4 className="font-bold text-sm text-slate-900 mt-1 mb-2">
                Executive On-Demand VIP
              </h4>
              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                Tailored 1-on-1 scheduling with pick-up and drop-off assistance, dedicated trainer, and priority DVLA testing slot.
              </p>
              <span className="text-[11px] font-semibold text-slate-500">
                Duration: Flexible Custom Pace
              </span>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-reho-navy-950 text-white rounded-card p-8 sm:p-10 border border-slate-800 text-center space-y-4">
          <h3 className="text-2xl font-bold font-display">
            Start Your Enrolment Today
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Early registration ensures your preferred timing slot and immediate access to the Zoom theory classroom link.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/driving-school/register"
              className="px-8 py-3.5 rounded-btn bg-reho-gold-500 hover:bg-reho-gold-400 text-reho-navy-950 font-bold text-xs uppercase tracking-wider shadow-md transition-colors"
            >
              Fill Out Enrolment Form
            </Link>
            <a
              href="tel:0243744631"
              className="px-6 py-3.5 rounded-btn bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center"
            >
              <FaPhoneAlt className="mr-2 text-xs" /> 024 374 4631
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
