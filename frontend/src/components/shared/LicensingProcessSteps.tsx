import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaIdCard, FaBook, FaCar, FaAward, FaDesktop, FaCheckCircle } from 'react-icons/fa';

export const LicensingProcessSteps: React.FC = () => {
  const steps = [
    {
      step: '01',
      icon: FaIdCard,
      title: 'Registration & Permit',
      desc: 'Complete online registration and initiate DVLA learner permit clearance.',
    },
    {
      step: '02',
      icon: FaBook,
      title: 'Theory Classes',
      desc: 'Master the Ghana Highway Code, road signs, and defensive driving via Zoom or in-person.',
    },
    {
      step: '03',
      icon: FaCar,
      title: 'Practical Wheel',
      desc: 'Hands-on road training in dual-control vehicles scheduled around your routine.',
    },
    {
      step: '04',
      icon: FaDesktop,
      title: 'Mock Road Exam',
      desc: 'Internal computerized mock exam and comprehensive road simulation.',
    },
    {
      step: '05',
      icon: FaCheckCircle,
      title: 'Official DVLA Test',
      desc: 'Official DVLA theory examination and in-traffic driving test with vehicle escort.',
    },
    {
      step: '06',
      icon: FaAward,
      title: 'License & Certificate',
      desc: 'Receive your official DVLA driver’s license and Certificate of Competency.',
    },
  ];

  return (
    <section className="py-14 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
            Clear 6-Stage Roadmap
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
            How to Get Your License
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2 leading-relaxed">
            Structured step-by-step pathway from first lesson to official certification.
          </p>
        </div>

        {/* Square Center-Aligned Step Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10 justify-center">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="aspect-square flex flex-col items-center justify-center text-center p-5 bg-white border border-gray-200 rounded-2xl hover:border-blue-700 hover:shadow-sm transition-all duration-300 group"
              >
                {/* Centered Step Indicator & Icon */}
                <div className="relative mb-3">
                  <div className="w-14 h-14 rounded-full border border-gray-200 text-blue-700 flex items-center justify-center text-lg group-hover:border-blue-700 group-hover:scale-110 transition-all duration-300">
                    <Icon />
                  </div>
                  <span className="absolute -top-1 -right-1 bg-blue-700 text-white font-mono font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {item.step}
                  </span>
                </div>

                {/* Centered Title & Description */}
                <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1.5 group-hover:text-blue-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-[170px]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            to="/driving-school/register"
            className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded transition shadow-sm"
          >
            Start Your Registration <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LicensingProcessSteps;
