import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export const LicensingProcessSteps: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Registration & Permit',
      desc: 'Complete online registration and initiate DVLA learner permit clearance.',
    },
    {
      step: '02',
      title: 'Theory Classes',
      desc: 'Learn the Ghana Highway Code, road signs, and defensive driving rules.',
    },
    {
      step: '03',
      title: 'Practical Driving',
      desc: 'One-on-one road sessions in dual-control vehicles tailored to your schedule.',
    },
    {
      step: '04',
      title: 'Mock Examination',
      desc: 'Computerized theory preparation and in-traffic driving simulations.',
    },
    {
      step: '05',
      title: 'DVLA Testing',
      desc: 'Official computerized examination and road driving test with instructor escort.',
    },
    {
      step: '06',
      title: 'License Issuance',
      desc: 'Receive your official DVLA driver’s license and Certificate of Competency.',
    },
  ];

  return (
    <section className="py-14 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            How to Get Your License
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            A simple step-by-step process from enrollment to certification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="border-t-2 border-gray-100 hover:border-blue-700 pt-5 transition-colors group"
            >
              <div className="text-2xl font-bold text-blue-700 mb-2">
                {item.step}
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-1.5 group-hover:text-blue-700 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/driving-school/register"
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-5 py-2.5 rounded transition shadow-sm"
          >
            <span>Get Started</span>
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LicensingProcessSteps;
