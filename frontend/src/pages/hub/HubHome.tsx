import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPhone, FaArrowRight, FaCar, FaHandsHelping, FaTools, FaBuilding } from 'react-icons/fa';

const divisions = [
  {
    name: 'Driving School & Consultancy',
    desc: 'Accredited driver education, DVLA licensing facilitation, and defensive road training.',
    path: '/driving-school',
    image: '/images/ghana-driving-hero-lhd.jpg',
    active: true,
  },
  {
    name: 'Accident Claims Assistance',
    desc: 'Incident documentation, insurer liaison, damage evaluation, and fast settlement.',
    path: '/contact?service=accident-claims',
    image: '/images/auto-klinick.jpg',
    active: false,
  },
  {
    name: 'Insurance & Evaluation',
    desc: 'Independent vehicle appraisal, loss assessment, pre-purchase inspection, and valuation.',
    path: '/contact?service=insurance-assessor',
    image: '/images/tyre-maintenance.jpg',
    active: false,
  },
  {
    name: 'Car Rental & 24/7 Towing',
    desc: 'Corporate fleet hire, daily rental, vehicle repairs, and 24/7 emergency roadside towing.',
    path: '/contact?service=car-rental-towing',
    image: '/images/rental-towing.jpg',
    active: false,
  },
  {
    name: 'Mining Support Services',
    desc: 'Site logistics, heavy equipment deployment, transit operations, and HSEQ compliance.',
    path: '/contact?service=mining-support',
    image: '/images/mining-support.jpg',
    active: false,
  },
  {
    name: 'Building & Property',
    desc: 'Commercial and residential construction, project management, and accommodation solutions.',
    path: '/contact?service=building-construction',
    image: '/images/construction.jpg',
    active: false,
  },
];

export const HubHome: React.FC = () => {
  return (
    <div className="bg-white">
      {/* ── 1. HERO SECTION WITH DIAGONAL TRAPEZIUM DIVISION & FRAMER MOTION ── */}
      <section className="bg-white border-b border-gray-100 py-12 sm:py-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Framer Motion Staggered Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5"
            >
              {/* <span className="inline-block text-xs font-semibold text-blue-700 tracking-wider uppercase">
                Rehotech Ghana • Est. 2016
              </span> */}
              <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
                One Partner.<br />Multiple Solutions.
              </h1>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-lg">
                Integrated driver training, automotive care, and corporate support services across Ghana.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/driving-school"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded text-sm transition shadow-sm hover:-translate-y-0.5 active:translate-y-0"
                >
                  Driving School
                </Link>
                <Link
                  to="/businesses"
                  className="border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold px-6 py-3 rounded text-sm transition hover:-translate-y-0.5"
                >
                  Our Businesses
                </Link>
                <Link
                  to="/contact"
                  className="border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold px-6 py-3 rounded text-sm transition hover:-translate-y-0.5"
                >
                  Contact Us
                </Link>
              </div>

              {/* Minimal Trust Indicators */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center gap-5 text-sm text-gray-600">
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  DVLA-Accredited Curriculum
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  Accra &amp; Kumasi Branches
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  Complete Licensing Support
                </span>
              </div>
            </motion.div>

            {/* Right Column: Diagonal Division Trapezium Shape Side-by-Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="lg:col-span-6 relative group"
            >
              {/* Outer decorative angled border frame */}
              <div
                className="absolute -inset-1 border border-blue-700/20 rounded-2xl hidden lg:block trapezium-right transition-transform duration-500 group-hover:scale-105"
              />

              {/* Trapezium Shaped Image Container */}
              <div
                className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[340px] sm:h-[420px] w-full trapezium-right bg-gray-50"
              >
                <img
                  src="/images/ghana-fleet-facility.jpg"
                  alt="Rehotech Facility and Training Fleet in Ghana"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge (Stevens-Style Float Animation) */}
              <div className="absolute -bottom-4 -left-4 sm:left-4 bg-white border border-gray-200 rounded-xl p-3 shadow-md animate-float flex items-center gap-3 z-10">
                <div className="w-8 h-8 rounded-full border border-blue-200 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                  ★
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">DVLA Accredited</div>
                  <div className="text-xs text-gray-500">Kumasi &amp; Accra Operations</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. OPERATING DIVISIONS: SQUARE CENTER-ALIGNED CARDS ────────── */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
              Operating Divisions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              What We Do
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">
              Specialized services tailored for individuals, fleets, and institutional clients.
            </p>
          </div>

          {/* Division Cards with Full-Width Images (matches Courses cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((d, idx) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="flex flex-col justify-between text-left items-start bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-blue-700 hover:shadow-md transition-all duration-300 group w-full"
              >
                {/* Full Width Image */}
                <div className="w-full h-48 sm:h-52 overflow-hidden relative shrink-0">
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-semibold text-white bg-gray-900/80 backdrop-blur-sm px-2.5 py-1 rounded">
                      Division 0{idx + 1}
                    </span>
                  </div>
                </div>

                {/* Left-Aligned Title & Text */}
                <div className="p-5 sm:p-6 w-full flex-1 flex flex-col justify-between items-start text-left">
                  <div className="w-full">
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-1.5 group-hover:text-blue-700 transition-colors line-clamp-1">
                      {d.name}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                      {d.desc}
                    </p>
                  </div>

                  {/* Action Link */}
                  <div className="w-full pt-3 border-t border-gray-100 flex items-center justify-start">
                    {d.active ? (
                      <Link
                        to={d.path}
                        className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded transition shadow-sm"
                      >
                        <span>Enter Driving School</span>
                        <FaArrowRight className="text-[10px]" />
                      </Link>
                    ) : (
                      <Link
                        to={d.path}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-700 font-semibold hover:underline"
                      >
                        <span>Inquire About Service</span>
                        <FaArrowRight className="text-[10px]" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. MEDIA SPOTLIGHT: DIAGONAL TRAPEZIUM DIVISION (LEFT CUT) ──── */}
      <section className="py-14 bg-white border-t border-gray-100 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Media: Diagonal Division Trapezium Shape */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative group"
            >
              <div
                className="absolute -inset-1 border border-blue-700/20 rounded-2xl hidden lg:block trapezium-left transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[340px] sm:h-[400px] w-full trapezium-left bg-gray-50"
              >
                <img
                  src="/images/ghana-driving-cockpit-lhd.jpg"
                  alt="Practical Left-Hand Drive In-Car Driver Training in Ghana"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* 60% Deposit Floating Badge */}
              <div className="absolute -bottom-4 right-4 bg-white border border-gray-200 rounded-xl p-3 shadow-md animate-float flex items-center gap-2.5 z-10">
                <div className="w-8 h-8 rounded-full border border-blue-200 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                  ★
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">60% Down Payment</div>
                  <div className="text-xs text-gray-500">Begin training immediately</div>
                </div>
              </div>
            </motion.div>

            {/* Right: Concise Value Summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Driver Education &amp; Licensing
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
                Learn Safely. Pass Confidently.
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Comprehensive Driver Education for Every Road Condition from Fundamental Vehicle Control to Road-Ready Competence and DVLA Test Readiness.
              </p>
              {/* <p className="text-gray-600 text-base leading-relaxed">
                Structured driver education designed for Ghanaian road conditions, from beginner wheel controls to DVLA test clearance.
              </p> */}

              <div className="space-y-2.5 pt-2">
                {[
                  'Accredited instructors with patient one-on-one coaching',
                  'Modern dual-control manual and automatic training vehicles',
                  'Flexible theory (live Zoom or classroom) with mock DVLA tests',
                  'Assistance with medical eye exams and official licensing',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm sm:text-base text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-3">
                <Link
                  to="/driving-school/register"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded transition shadow-sm"
                >
                  Enroll Today
                </Link>
                <Link
                  to="/driving-school/courses"
                  className="border border-gray-300 text-gray-700 font-semibold text-sm px-5 py-3 rounded hover:border-gray-400 transition"
                >
                  View Courses
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 4. WHY PARTNER WITH REHOTECH: SQUARE CENTER-ALIGNED CARDS ─── */}
      <section className="py-14 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
              Why Choose Rehotech
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              Dependable Partner at Every Step
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">
              Integrated services supporting personal mobility and commercial operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">
            {[
              {
                icon: FaCar,
                title: 'Driver Support',
                desc: 'Complete training, DVLA licence acquisition, documentation, and insurance claims.',
              },
              {
                icon: FaHandsHelping,
                title: 'Free Registration',
                desc: 'Access standby assistance and emergency support whenever you are on the road.',
              },
              {
                icon: FaTools,
                title: 'Mobility Continuity',
                desc: '24/7 vehicle towing, replacement rental sedans, and coordinated repair liaison.',
              },
              {
                icon: FaBuilding,
                title: 'Beyond Automotive',
                desc: 'Mining logistics, property management, and commercial construction in Ghana.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                  className="aspect-square flex flex-col items-center justify-center text-center p-6 bg-white border border-gray-200 rounded-2xl hover:border-blue-700 hover:shadow-sm transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-full border border-gray-200 text-blue-700 flex items-center justify-center text-xl mb-4 group-hover:border-blue-700 group-hover:scale-110 transition-all duration-300">
                    <Icon />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5 group-hover:text-blue-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed max-w-[190px]">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. CALL TO ACTION ──────────────────────────────────────────── */}
      <section className="py-10 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Ready to Start Driving or Inquire About Services?
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Connect with our admissions desk in Accra, Kumasi, Takoradi, or Nkawkaw.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/driving-school/register"
                className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-5 py-2.5 rounded transition shadow-sm"
              >
                Register Online
              </Link>
              <a
                href="tel:0243744631"
                className="border border-gray-300 text-gray-700 font-semibold text-xs px-4 py-2.5 rounded hover:border-gray-400 transition inline-flex items-center gap-1.5"
              >
                <FaPhone className="text-[10px] text-blue-700" /> 024 374 4631
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HubHome;
