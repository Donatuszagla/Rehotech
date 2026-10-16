import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

export const LicensingProcessSteps: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Register & Eye Test',
      desc: 'Complete your registration online or in-person and take the certified medical eye test at our center.',
    },
    {
      step: '02',
      title: 'Theory Classes',
      desc: 'Attend Theory ( Zoom / In person ) sessions covering Ghana road signs, highway code, and defensive driving.',
    },
    {
      step: '03',
      title: 'Practical Driving',
      desc: 'Master real-world driving on modern certified training vehicles with dedicated instructors at your scheduled time.',
    },
    {
      step: '04',
      title: 'Mock & DVLA Exam',
      desc: 'Take computerized practice tests and complete the official DVLA theory and practical driving evaluations.',
    },
    {
      step: '05',
      title: 'Receive Your License',
      desc: 'Pass your exam and receive your official DVLA driver’s license with complete peace of mind.',
    },
  ];

  return (
    <section className="py-16 bg-gray-50 border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            Simple 5-Step Process
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-2">
            How to Get Your Driver’s License
          </h2>
          <p className="text-gray-600 text-sm">
            We guide you through every stage from complete beginner to fully licensed driver.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-10">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-lg p-5 relative flex flex-col justify-between pro-card-hover hover:border-blue-400 group cursor-default"
            >
              <div>
                <span className="text-2xl font-extrabold text-blue-700 mb-2 block font-mono group-hover:translate-x-1 transition-transform duration-200">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors duration-200">{item.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/driving-school/register"
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded transition"
          >
            Start Your Registration <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </section>
  );
};
