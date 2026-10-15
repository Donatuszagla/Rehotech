import React from 'react';
import { Link } from 'react-router-dom';
import { LicensingProcessSteps } from '../../components/shared/LicensingProcessSteps';
import { FaIdCard, FaCheckCircle, FaEye, FaFileAlt, FaArrowRight } from 'react-icons/fa';

export const EnrollmentGuide: React.FC = () => {
  const requirements = [
    {
      title: 'Valid Ghana Card / Passport',
      desc: 'All applicants must present an authentic Ghana Card or valid Ghanaian passport for DVLA registration.',
      icon: FaIdCard,
    },
    {
      title: 'Minimum Age Requirement',
      desc: 'Applicants must be at least 18 years old for a Class B private driver’s license (16+ with guardian consent for practical training).',
      icon: FaCheckCircle,
    },
    {
      title: 'Certified Medical Eye Test',
      desc: 'Conducted directly on-site at Rehotech or an approved optometry partner to certify your visual fitness.',
      icon: FaEye,
    },
    {
      title: 'Theory Classes Completion',
      desc: 'Attendance of the mandatory live Zoom lectures covering road safety, traffic rules, and highway regulations.',
      icon: FaFileAlt,
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ── Hero Banner with Photo ─────────────────────────────────────── */}
      <section className="relative py-20 bg-gray-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center animate-kenburns"
          style={{ backgroundImage: "url('/images/in-car.jpg')" }}
        />
        <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-900/60 border border-blue-400/30 px-3.5 py-1 rounded-full inline-block mb-3">
            Enrollment Roadmap
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-3">
            How to Enroll & Obtain Your Driver’s License
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about registration documents, training schedules, eye tests, and the official DVLA examination roadmap.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* 4 Requirements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {requirements.map((req, idx) => {
            const Icon = req.icon;
            return (
              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <div className="w-10 h-10 rounded bg-blue-50 text-blue-700 flex items-center justify-center text-lg mb-4">
                  <Icon />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{req.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{req.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 5-Step Process */}
        <div className="mb-16">
          <LicensingProcessSteps />
        </div>

        {/* Timetable / Cohort Options with Photo */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 max-w-4xl mx-auto mb-12 shadow-sm">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Training Cohorts & Schedules
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded bg-gray-50 border border-gray-200">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block mb-1">
                Weekend Cohort (Popular)
              </span>
              <h4 className="font-bold text-base text-gray-900 mb-2">
                For Busy Workers & Students
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                Theory classes via Zoom on weekday evenings (7:30 PM – 9:00 PM). Practical driving sessions held on Saturdays and Sundays at your preferred time.
              </p>
              <span className="text-xs font-semibold text-gray-700">Days: Saturdays & Sundays</span>
            </div>

            <div className="p-5 rounded bg-gray-50 border border-gray-200">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block mb-1">
                Weekday Cohort
              </span>
              <h4 className="font-bold text-base text-gray-900 mb-2">
                For Accelerated Learners
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                Morning or afternoon practical driving slots from Monday through Friday. Fast-track your in-car experience in 2 to 3 weeks.
              </p>
              <span className="text-xs font-semibold text-gray-700">Days: Monday to Friday</span>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/driving-school/register"
              className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded transition"
            >
              Register Now <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
