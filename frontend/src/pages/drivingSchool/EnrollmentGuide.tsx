import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LicensingProcessSteps } from '../../components/shared/LicensingProcessSteps';
import { FaIdCard, FaUser, FaCheckCircle, FaFileAlt } from 'react-icons/fa';

export const EnrollmentGuide: React.FC = () => {
  const requirements = [
    {
      title: 'Valid Ghana Card / Passport',
      desc: 'Authentic Ghana Card or valid passport for official DVLA registration.',
      icon: FaIdCard,
    },
    {
      title: 'Age Requirement',
      desc: 'At least 18 years old for a Class B private driver’s license.',
      icon: FaUser,
    },
    {
      title: 'Permit & Clearance',
      desc: 'Learner permit registration and official DVLA verification clearance.',
      icon: FaCheckCircle,
    },
    {
      title: 'Theory Classes',
      desc: 'Road signs, traffic regulations, and defensive driving lessons.',
      icon: FaFileAlt,
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* ── 1. HERO SECTION WITH DIAGONAL TRAPEZIUM DIVISION & FRAMER MOTION ── */}
      <section className="bg-white border-b border-gray-100 py-12 sm:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Enrollment Roadmap
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
                How to Enroll &amp; Get Licensed
              </h1>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-lg">
                Required identification, training schedules, permit clearance, and the official DVLA testing pathway.
              </p>
              <div className="pt-2">
                <Link
                  to="/driving-school/register"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-5 py-2.5 rounded transition shadow-sm hover:-translate-y-0.5 inline-block"
                >
                  Register Online Now
                </Link>
              </div>
            </motion.div>

            {/* Right Media: Diagonal Division Trapezium Shape */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="lg:col-span-6 relative group"
            >
              <div
                className="absolute -inset-1.5 border border-blue-700/20 rounded-2xl hidden lg:block trapezium-right transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[300px] sm:h-[360px] w-full trapezium-right bg-gray-50"
              >
                <img
                  src="/images/ghana-theory-classroom.jpg"
                  alt="Ghana Theory and Road Safety Education"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 sm:left-4 bg-white border border-gray-200 rounded-xl p-3 shadow-md animate-float flex items-center gap-2.5 z-10">
                <div className="w-8 h-8 rounded-full border border-blue-200 text-blue-700 flex items-center justify-center font-bold text-xs">
                  ★
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">DVLA Accredited</div>
                  <div className="text-[10px] text-gray-400">Classroom &amp; Live Zoom</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* 4 Requirements: Square Center-Aligned Cards */}
        <div className="mb-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
              Entry Requirements
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mt-1">
              What You Need to Start
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">
            {requirements.map((req, idx) => {
              const Icon = req.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                  className="aspect-square flex flex-col items-center justify-center text-center p-6 bg-white border border-gray-200 rounded-2xl hover:border-blue-700 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-full border border-gray-200 text-blue-700 flex items-center justify-center text-lg mb-4 group-hover:border-blue-700 group-hover:scale-110 transition-all duration-300">
                    <Icon />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1.5 group-hover:text-blue-700 transition-colors">
                    {req.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed max-w-[190px]">
                    {req.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 5-Step Process */}
        <div className="mb-14">
          <LicensingProcessSteps />
        </div>

        {/* Training Cohorts */}
        <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto bg-white">
          <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
            Training Cohort Options
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-gray-200 bg-white hover:border-blue-700 transition-all">
              <span className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider block mb-1">
                Weekend Cohort (Popular)
              </span>
              <h4 className="font-bold text-sm text-gray-900 mb-1.5">
                For Busy Professionals &amp; Students
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed mb-3">
                Theory classes on weekday evenings via Zoom (7:30 PM – 9:00 PM). Practical driving sessions held on Saturdays and Sundays.
              </p>
              <span className="text-xs text-gray-700 font-medium">Days: Saturdays &amp; Sundays</span>
            </div>

            <div className="p-6 rounded-xl border border-gray-200 bg-white hover:border-blue-700 transition-all">
              <span className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider block mb-1">
                Weekday Cohort
              </span>
              <h4 className="font-bold text-sm text-gray-900 mb-1.5">
                Accelerated Training
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed mb-3">
                Theory and practical sessions held from Monday to Friday with morning, afternoon, or evening scheduling slots.
              </p>
              <span className="text-xs text-gray-700 font-medium">Days: Monday to Friday</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentGuide;
