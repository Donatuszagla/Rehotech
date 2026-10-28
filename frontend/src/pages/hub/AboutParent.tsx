import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaCar, FaHandsHelping, FaTools, FaBuilding } from 'react-icons/fa';

export const AboutParent: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* ── 1. HERO SECTION WITH DIAGONAL TRAPEZIUM DIVISION & FRAMER MOTION ── */}
      <section className="bg-white border-b border-gray-100 py-12 sm:py-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                About Rehotech Ghana Limited
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
                One Partner.<br />A Lifetime of Support.
              </h1>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-lg">
                Established in 2016, Rehotech Ghana delivers integrated driver education, automotive solutions, accident claims support, mining logistics, and construction services across Ghana.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/driving-school"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-5 py-2.5 rounded transition shadow-sm hover:-translate-y-0.5"
                >
                  Visit Driving School
                </Link>
                <Link
                  to="/contact"
                  className="border border-gray-300 text-gray-700 font-semibold text-xs px-5 py-2.5 rounded hover:border-gray-400 transition hover:-translate-y-0.5"
                >
                  Contact Management
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Diagonal Division Trapezium Shape */}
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
                className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[320px] sm:h-[380px] w-full trapezium-right bg-gray-50"
              >
                <img
                  src="/images/ghana-fleet-facility.jpg"
                  alt="Rehotech Corporate Facility in Ghana"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 sm:left-4 bg-white border border-gray-200 rounded-xl p-3 shadow-md animate-float flex items-center gap-2.5 z-10">
                <div className="w-8 h-8 rounded-full border border-blue-200 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                  ★
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Operating Since 2016</div>
                  <div className="text-xs text-gray-500">Kumasi, Accra &amp; Nationwide</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. CORE PILLARS: SQUARE CENTER-ALIGNED CARDS ────────────────── */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
              Our Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              Core Operating Pillars
            </h2>
            <p className="text-gray-600 text-base mt-2 leading-relaxed">
              Integrated solutions built on safety, reliability, and prompt execution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">
            {[
              {
                icon: FaCar,
                title: 'Driver Training & DVLA',
                desc: 'Accredited training, in-car practical sessions, medical eye exams, and DVLA exam preparation.',
              },
              {
                icon: FaHandsHelping,
                title: 'Free Registration',
                desc: 'Access prompt advisory and standby roadside assistance during breakdowns or emergencies.',
              },
              {
                icon: FaTools,
                title: 'Automotive & Mobility',
                desc: '24/7 towing, replacement rental sedans, insurance damage appraisal, and repair liaison.',
              },
              {
                icon: FaBuilding,
                title: 'Industrial & Building',
                desc: 'Mining logistics, heavy machinery deployment, commercial construction, and property care.',
              },
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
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
                  <div className="w-14 h-14 rounded-full border border-gray-200 text-blue-700 flex items-center justify-center text-xl mb-4 group-hover:border-blue-700 group-hover:scale-110 transition-all duration-300">
                    <Icon />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed max-w-[210px]">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. MEDIA SPOTLIGHT: DIAGONAL TRAPEZIUM DIVISION (LEFT CUT) ──── */}
      <section className="py-14 bg-white border-t border-gray-100 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Real Ghana Graduate Photo with Trapezium Cut */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative group"
            >
              <div
                className="absolute -inset-1 border border-blue-700/20 rounded-2xl hidden lg:block trapezium-left transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[320px] sm:h-[380px] w-full trapezium-left bg-gray-50"
              >
                <img
                  src="/images/ghana-graduate-license.jpg"
                  alt="Certified DVLA Driver License Holder"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Proven Track Record
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
                Your Road to Driving Independence
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                We empower learners of all experience levels with patient instruction, modern dual-control training vehicles, and comprehensive DVLA test guidance.
              </p>

              <div className="space-y-3 pt-2 text-sm sm:text-base text-gray-700">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  <span>98% first-time pass rate on statutory DVLA computerized exams</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  <span>60% initial deposit option to begin classes immediately</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  <span>Active branches across Accra, Kumasi, Takoradi, and Nkawkaw</span>
                </div>
              </div>

              <div className="pt-3">
                <Link
                  to="/driving-school/register"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded transition shadow-sm"
                >
                  Enroll Today
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 4. CLEAN CALL TO ACTION ────────────────────────────────────── */}
      <section className="py-10 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg sm:text-2xl font-bold text-gray-900">
                Partner with Rehotech Ghana
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mt-1">
                Reach out for individual driving courses or corporate fleet partnerships.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded transition shadow-sm"
              >
                Contact Us
              </Link>
              <a
                href="tel:0243744631"
                className="border border-gray-300 text-gray-700 font-semibold text-sm px-5 py-3 rounded hover:border-gray-400 transition inline-flex items-center gap-2"
              >
                <FaPhoneAlt className="text-xs text-blue-700" /> 024 374 4631
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutParent;
