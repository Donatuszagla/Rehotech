import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@apollo/client';
import { GET_COURSES, GET_PACKAGES } from '../../graphql/queries';
import { COURSES_DATA, PACKAGES_DATA, Course, PackageTier } from '../../graphql/mockData';
import { TrustCardsStrip } from '../../components/shared/TrustCardsStrip';
import { LicensingProcessSteps } from '../../components/shared/LicensingProcessSteps';
import { TestimonialCarousel } from '../../components/shared/TestimonialCarousel';
import { FAQAccordion } from '../../components/shared/FAQAccordion';
import { CourseCard } from '../../components/division/CourseCard';
import { PackageTable } from '../../components/division/PackageTable';
import { ScrollReveal } from '../../components/shared/ScrollReveal';
import { CourseCardSkeleton, PackageCardSkeleton } from '../../components/shared/SkeletonLoaders';
import { FaPhoneAlt, FaWhatsapp, FaArrowRight, FaShieldAlt, FaCar, FaClock } from 'react-icons/fa';

export const DivisionHome: React.FC = () => {
  const { data: coursesData, loading: coursesLoading } = useQuery(GET_COURSES);
  const { data: packagesData, loading: packagesLoading } = useQuery(GET_PACKAGES);

  const courses: Course[] = coursesData?.courses || COURSES_DATA;
  const packages: PackageTier[] = packagesData?.packages || PACKAGES_DATA;

  return (
    <div className="bg-white">
      {/* ── 1. HERO SECTION WITH DIAGONAL TRAPEZIUM DIVISION & FRAMER MOTION ── */}
      <section className="bg-white border-b border-gray-100 py-12 sm:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content: Staggered Framer Motion Animation */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="inline-block text-xs font-semibold text-blue-700 uppercase tracking-wider">
                DVLA Accredited Driver Academy • Ghana
              </span>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Learn to Drive Confidently &amp; Get Licensed.
              </h1>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-lg">
                Certified in-car training, flexible theory (live Zoom or classroom), and official DVLA license facilitation in Accra and Kumasi.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/driving-school/register"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded text-sm transition shadow-sm hover:-translate-y-0.5"
                >
                  Register Online
                </Link>
                <Link
                  to="/driving-school/courses"
                  className="border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold px-5 py-3 rounded text-sm transition hover:-translate-y-0.5"
                >
                  Courses &amp; Fees
                </Link>
                <a
                  href="https://wa.me/233243744631"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-gray-300 hover:border-gray-400 text-gray-700 font-medium px-4 py-3 rounded text-sm transition inline-flex items-center gap-2 hover:-translate-y-0.5"
                >
                  <FaWhatsapp className="text-green-600 text-sm" /> WhatsApp
                </a>
              </div>

              {/* Minimal Trust Indicators */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  <span>DVLA Certified Instructors</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  <span>60% Initial Deposit Available</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  <span>High First-Time Pass Rate</span>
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
              {/* Outer decorative angled border */}
              <div
                className="absolute -inset-1.5 border border-blue-700/20 rounded-2xl hidden lg:block trapezium-right transition-transform duration-500 group-hover:scale-105"
              />

              {/* Trapezium Shaped Image Container */}
              <div
                className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[360px] sm:h-[440px] w-full trapezium-right bg-gray-50"
              >
                <img
                  src="/images/ghana-driving-hero-lhd.jpg"
                  alt="Practical Left-Hand Drive Driving Lesson in Ghana"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Stevens-Inspired Floating 60% Deposit Badge */}
              <div className="absolute -bottom-5 -left-4 sm:left-4 bg-white border border-gray-200 rounded-xl p-3.5 shadow-md animate-float flex items-center gap-3 z-10">
                <div className="w-9 h-9 rounded-full border border-blue-200 text-blue-700 flex items-center justify-center font-bold text-sm shrink-0">
                  ★
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Start with 60% Deposit</div>
                  <div className="text-xs text-gray-500">Flexible payment while you learn</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. TRUST CARDS STRIP (SQUARE CENTER-ALIGNED CARDS) ──────────── */}
      <TrustCardsStrip />

      {/* ── 3. THEORY & ROAD SAFETY WITH DIAGONAL TRAPEZIUM DIVISION ────── */}
      <section className="py-14 bg-white border-t border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Comprehensive Curriculum
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
                Quality Driver Education Tailored to You
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                From basic vehicle controls to defensive driving across busy Ghanaian roundabouts and highway junctions.
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  'Theory classes via Zoom or in-person at your convenience',
                  'Learner permit processing & DVLA clearance assistance',
                  'Dedicated practical sessions in dual-control sedans and SUVs',
                  'Computerized mock exams to ensure a first-time pass',
                  'Branch pickup and flexible morning, afternoon, and weekend slots',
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
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-5 py-2.5 rounded transition shadow-sm"
                >
                  Enroll Today
                </Link>
                <a
                  href="tel:0243744631"
                  className="border border-gray-300 text-gray-700 font-semibold text-sm px-4 py-2.5 rounded hover:border-gray-400 transition inline-flex items-center gap-1.5"
                >
                  <FaPhoneAlt className="text-xs text-blue-700" /> Call: 024 374 4631
                </a>
              </div>
            </motion.div>

            {/* Right Media: Diagonal Division Trapezium Shape */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative group"
            >
              <div
                className="absolute -inset-1 border border-blue-700/20 rounded-2xl hidden lg:block trapezium-right transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[340px] sm:h-[400px] w-full trapezium-right bg-gray-50"
              >
                <img
                  src="/images/ghana-theory-classroom.jpg"
                  alt="Ghana Road Safety & Theory Classroom Training"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 4. KEY METRICS: SQUARE CENTER-ALIGNED CARDS ─────────────────── */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 justify-center">
            {[
              { stat: '98%', label: 'First-Time Pass Rate' },
              { stat: '500+', label: 'Licensed Drivers Trained' },
              { stat: '100%', label: 'Certified Dual-Control Fleet' },
              { stat: '4', label: 'Branches Across Ghana' },
            ].map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="aspect-square flex flex-col items-center justify-center text-center p-6 bg-white border border-gray-200 rounded-2xl hover:border-blue-700 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-1.5 font-mono">
                  {m.stat}
                </div>
                <div className="text-sm text-gray-600 font-medium max-w-[150px] leading-snug">
                  {m.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. FEATURED COURSES: SQUARE CENTER-ALIGNED CARDS ───────────── */}
      <section className="py-14 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Training Programs
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
                Featured Courses
              </h2>
            </div>
            <Link
              to="/driving-school/courses"
              className="text-blue-700 font-semibold text-xs hover:underline inline-flex items-center gap-1"
            >
              View all courses <FaArrowRight className="text-[10px]" />
            </Link>
          </div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <CourseCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center">
              {courses.slice(0, 3).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── 6. GRADUATE SPOTLIGHT: DIAGONAL TRAPEZIUM DIVISION (LEFT CUT) ── */}
      <section className="py-14 bg-white border-t border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Diagonal Trapezium Shape Graduate Photo */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative group"
            >
              <div
                className="absolute -inset-1 border border-blue-700/20 rounded-2xl hidden lg:block trapezium-left transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[320px] sm:h-[400px] w-full trapezium-left bg-gray-50"
              >
                <img
                  src="/images/ghana-graduate-license.jpg"
                  alt="Rehotech Driving School Graduate Holding Official DVLA License"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </motion.div>

            {/* Right: Minimal Graduate Quote & Details */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-4"
            >
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Verified Graduate Success
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
                “I Passed My DVLA Exam on My First Try.”
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Structured theory and road guidance take you smoothly from vehicle basics to official DVLA licensing with zero stress.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/driving-school/register"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-5 py-2.5 rounded transition shadow-sm"
                >
                  Start Your Enrolment
                </Link>
                <Link
                  to="/driving-school/enrollment-guide"
                  className="border border-gray-300 text-gray-700 font-semibold text-sm px-4 py-2.5 rounded hover:border-gray-400 transition"
                >
                  Enrollment Guide
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 7. TRANSPARENT PRICING TIERS (STEVENS-INSPIRED TABS) ────────── */}
      <section className="py-14 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
              Tuition &amp; Fees
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              Transparent Package Fees
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">
              All prices include Theory (Zoom / in-person), in-car practical hours, and DVLA facilitation.
            </p>
          </div>

          {packagesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <PackageCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <PackageTable packages={packages} />
          )}
        </div>
      </section>

      {/* ── 8. 5-STEP LICENSING ROADMAP (SQUARE CENTER-ALIGNED CARDS) ───── */}
      <LicensingProcessSteps />

      {/* ── 9. STUDENT REVIEWS ─────────────────────────────────────────── */}
      <TestimonialCarousel />

      {/* ── 10. FAQS ───────────────────────────────────────────────────── */}
      <section className="py-14 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <FAQAccordion limit={4} />

          <div className="text-center mt-6">
            <Link
              to="/driving-school/faq"
              className="text-blue-700 font-semibold text-xs hover:underline inline-flex items-center gap-1"
            >
              See all frequently asked questions <FaArrowRight className="text-[10px]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 11. MINIMAL CALL-TO-ACTION ─────────────────────────────────── */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h3 className="text-lg sm:text-2xl font-bold text-gray-900">
                Ready to Get Behind the Wheel?
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mt-1.5 leading-relaxed">
                Online registration takes less than 2 minutes. Pick your cohort and start today.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/driving-school/register"
                className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded transition shadow-sm"
              >
                Register Now
              </Link>
              <a
                href="tel:0243744631"
                className="border border-gray-300 text-gray-700 font-semibold text-sm px-5 py-3 rounded hover:border-gray-400 transition"
              >
                024 374 4631
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DivisionHome;
