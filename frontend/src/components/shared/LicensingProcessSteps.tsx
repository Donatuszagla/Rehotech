import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUserCheck,
  FaFileAlt,
  FaCarSide,
  FaRoad,
  FaIdCard,
  FaCheck,
  FaArrowRight,
} from 'react-icons/fa';

export const LicensingProcessSteps: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: 1,
      title: 'Enroll & Learn',
      short: 'Accredited theory instruction',
      icon: FaUserCheck,
      details:
        'Submit your registration, complete the in-house medical eye test, and join interactive live Zoom theory lectures covering the Ghana Highway Code, road signs, and defensive driving principles.',
      badge: 'Step 01 • Foundation',
    },
    {
      num: 2,
      title: 'Written Exam',
      short: 'DVLA road safety testing',
      icon: FaFileAlt,
      details:
        'Practice with our computer-based DVLA mock examination software. Once confident, complete the official computerized theory examination with high pass rates.',
      badge: 'Step 02 • DVLA Computer Test',
    },
    {
      num: 3,
      title: 'Practical Driving',
      short: 'Hands-on wheel training',
      icon: FaCarSide,
      details:
        'Get behind the wheel of our modern dual-control training vehicles with certified senior instructors. Master vehicle handling, three-point turns, parallel parking, and heavy city traffic.',
      badge: 'Step 03 • Behind The Wheel',
    },
    {
      num: 4,
      title: 'Road Assessment',
      short: 'Tailored mock road exams',
      icon: FaRoad,
      details:
        'Undergo comprehensive mock road driving assessments simulating exact DVLA testing routes. Instructors rectify minor habits so you are 100% prepared for your official evaluation.',
      badge: 'Step 04 • Mock & Road Audit',
    },
    {
      num: 5,
      title: 'Get Licensed',
      short: 'Official DVLA certificate issued',
      icon: FaIdCard,
      details:
        'Pass the official DVLA road evaluation with flying colours! Rehotech facilitates your biometric documentation and final driver license issuance.',
      badge: 'Step 05 • Freedom On The Road',
      highlight: true,
    },
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-reho-cobalt-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-reho-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-reho-gold-400 bg-reho-gold-500/10 px-3 py-1 rounded-full border border-reho-gold-500/20 inline-block mb-3">
            DVLA Standardized Pathway
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white mb-4">
            5-Step Licensing Pathway UI
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            A clear, structured, and predictable progression from complete beginner to fully licensed, confident driver on Ghanaian roads.
          </p>
        </div>

        {/* 5-Step Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isSelected = activeStep === idx;
            return (
              <div
                key={s.num}
                onClick={() => setActiveStep(idx)}
                className={`cursor-pointer rounded-card p-5 transition-all duration-300 relative border ${
                  isSelected
                    ? 'bg-reho-navy-800 border-reho-cobalt-400 ring-2 ring-reho-cobalt-400/50 shadow-ambient-lg -translate-y-1'
                    : 'bg-reho-navy-950/70 border-slate-800 hover:border-slate-700 hover:bg-reho-navy-900'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${
                      s.highlight
                        ? 'bg-reho-gold-500 text-reho-navy-950 shadow-glow-gold'
                        : isSelected
                        ? 'bg-reho-cobalt-600 text-white shadow-glow-cobalt'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {s.num}
                  </div>
                  <Icon
                    className={`text-lg ${
                      isSelected ? 'text-reho-gold-400' : 'text-slate-500'
                    }`}
                  />
                </div>

                <h3 className="text-base font-bold text-white mb-1 leading-snug">
                  {s.title}
                </h3>
                <p className="text-xs text-slate-400 leading-normal">
                  {s.short}
                </p>

                {isSelected && (
                  <div className="mt-3 flex items-center text-[10px] text-reho-cobalt-400 font-bold uppercase tracking-wider">
                    <FaCheck className="mr-1 text-reho-gold-400" /> Active Stage
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Step Deep-Dive Box */}
        <div className="bg-reho-navy-800/90 border border-slate-700 rounded-card p-6 sm:p-8 max-w-4xl mx-auto shadow-ambient-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <span className="text-xs font-bold text-reho-gold-400 uppercase tracking-wider">
              {steps[activeStep].badge}
            </span>
            <h4 className="text-xl font-bold text-white">
              {steps[activeStep].title}: Detailed Requirements
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              {steps[activeStep].details}
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Link
              to="/driving-school/register"
              className="inline-flex items-center justify-center px-5 py-3 rounded-btn text-xs font-bold text-reho-navy-950 bg-reho-gold-500 hover:bg-reho-gold-400 transition-colors uppercase tracking-wider shadow-sm"
            >
              Start Stage 1 Today <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
