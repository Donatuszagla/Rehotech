import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_COURSES, GET_PACKAGES } from '../../graphql/queries';
import { COURSES_DATA, PACKAGES_DATA, Course, PackageTier } from '../../graphql/mockData';
import { TrustCardsStrip } from '../../components/shared/TrustCardsStrip';
import { LicensingProcessSteps } from '../../components/shared/LicensingProcessSteps';
import { TestimonialCarousel } from '../../components/shared/TestimonialCarousel';
import { FAQAccordion } from '../../components/shared/FAQAccordion';
import { CourseCard } from '../../components/division/CourseCard';
import { PackageTable } from '../../components/division/PackageTable';
import {
  FaCheckCircle,
  FaPhoneAlt,
  FaWhatsapp,
  FaShieldAlt,
  FaCar,
  FaVideo,
  FaUserGraduate,
  FaArrowRight,
  FaAward,
} from 'react-icons/fa';
import { ShieldCheck, Award, Sparkles } from 'lucide-react';

export const DivisionHome: React.FC = () => {
  const { data: coursesData } = useQuery(GET_COURSES);
  const { data: packagesData } = useQuery(GET_PACKAGES);

  const courses: Course[] = coursesData?.courses || COURSES_DATA;
  const packages: PackageTier[] = packagesData?.packages || PACKAGES_DATA;

  const curriculumChecklist = [
    'Road Safety, Signs, and Ghana Traffic Laws',
    'Vehicle Maintenance Essentials & Pre-Trip Diagnostics',
    'Interactive Theory Classes (Delivered via Zoom & Physical)',
    'Computerized DVLA Exam Preparation & Mock Tests',
    'Safety, Hazard Anticipation & Emergency Protocols',
    'Cultural Diversity & Courtesy on Ghanaian Roads',
    'Parent/Guardian & Sponsor Progress Involvement Program',
  ];

  return (
    <div className="bg-white">
      {/* SECTION 1: HERO (MAIN) */}
      <section className="relative bg-gradient-to-br from-reho-navy-950 via-reho-navy-900 to-reho-navy-800 text-white pt-16 pb-28 sm:pb-36 overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-reho-cobalt-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-reho-gold-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-reho-navy-800/80 border border-reho-navy-700 px-3.5 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-reho-gold-400 animate-pulse"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-reho-gold-400">
                  Division 1: Driving School & Licensing
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
                Saving Lives Through{' '}
                <span className="text-gradient-gold">Quality Education</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Step ahead with confidence. Master defensive driving with accredited DVLA instructors, interactive live Zoom classrooms, and dual-control vehicles in Accra and Kumasi.
              </p>

              {/* Call to action buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/driving-school/register"
                  className="w-full sm:w-auto px-8 py-4 rounded-btn font-bold text-sm bg-reho-gold-500 hover:bg-reho-gold-400 text-reho-navy-950 uppercase tracking-wider shadow-glow-gold transition-all duration-200 flex items-center justify-center"
                >
                  <Award className="w-4 h-4 mr-2" /> Register Now
                </Link>

                <Link
                  to="/driving-school/courses"
                  className="w-full sm:w-auto px-7 py-4 rounded-btn font-bold text-sm bg-reho-navy-800/90 hover:bg-reho-navy-700 text-white border border-slate-700 transition-colors flex items-center justify-center"
                >
                  Explore Courses <FaArrowRight className="ml-2 text-xs" />
                </Link>
              </div>

              {/* Trust Micro-Metrics */}
              <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>DVLA Compliant Curriculum</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaVideo className="text-reho-cobalt-400" />
                  <span>Zoom Theory Classes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaCar className="text-reho-gold-400" />
                  <span>Dual-Control Fleet</span>
                </div>
              </div>
            </div>

            {/* Right Card / Visual Badge */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md bg-gradient-to-b from-slate-800/70 to-slate-900/90 rounded-2xl p-6 sm:p-8 border border-slate-700 shadow-ambient-lg backdrop-blur-md">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-white p-1 shadow-md">
                    <img
                      src="/logo.jpeg"
                      alt="Rehotech Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-reho-gold-400 uppercase tracking-wider">
                      Official Training Center
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      Rehotech Driving School
                    </h3>
                    <p className="text-xs text-slate-400">
                      Accra Enclave & Kumasi Campus
                    </p>
                  </div>
                </div>

                <div className="space-y-3 bg-reho-navy-950/80 p-4 rounded-xl border border-slate-800 text-xs">
                  <div className="flex justify-between items-center text-slate-300">
                    <span>Accreditation:</span>
                    <strong className="text-white">DVLA Licensed Standard</strong>
                  </div>
                  <div className="flex justify-between items-center text-slate-300">
                    <span>Direct Telephone:</span>
                    <a href="tel:0243744631" className="text-reho-gold-400 font-bold hover:underline">
                      024 374 4631
                    </a>
                  </div>
                  <div className="flex justify-between items-center text-slate-300">
                    <span>WhatsApp Desk:</span>
                    <a
                      href="https://wa.me/233243744631"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 font-bold hover:underline"
                    >
                      +233 24 374 4631
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-700/60 text-center">
                  <p className="text-xs text-slate-300 italic mb-3">
                    “Our training programme is designed to equip learners with essential knowledge, practical skills, and confidence to become safe, responsible drivers.”
                  </p>
                  <Link
                    to="/driving-school/packages"
                    className="inline-block text-xs font-bold text-reho-gold-400 hover:text-white transition-colors"
                  >
                    View Baseline Pricing from GH₵ 850 →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THREE TRUST CARDS */}
      <TrustCardsStrip />

      {/* SECTION 3: INTRO / ABOUT TEASER ("Learn, Drive, Excel!") */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Callout */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative rounded-card overflow-hidden bg-gradient-to-tr from-reho-navy-950 to-reho-cobalt-900 text-white p-8 sm:p-10 shadow-ambient-lg border border-slate-200">
                <span className="text-[11px] font-bold uppercase tracking-widest text-reho-gold-400 block mb-2">
                  Our Corporate Mission
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold mb-4 leading-snug">
                  “Step Ahead With Confidence: Your Driving Journey Starts With Us!”
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  At Rehotech Driving School, we bridge the gap between classroom theory and real Ghanaian road conditions. Our structured modules eliminate road panic and instill lifetime safety habits.
                </p>

                <div className="space-y-2 border-t border-slate-700 pt-4 text-xs font-semibold">
                  <div className="flex items-center space-x-2 text-reho-gold-300">
                    <FaCheckCircle /> <span>Theory training delivered via Zoom</span>
                  </div>
                  <div className="flex items-center space-x-2 text-reho-gold-300">
                    <FaCheckCircle /> <span>Certified eye testing on-site</span>
                  </div>
                  <div className="flex items-center space-x-2 text-reho-gold-300">
                    <FaCheckCircle /> <span>Practical driving training & assessment</span>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    to="/driving-school/enrollment-guide"
                    className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-reho-gold-400 hover:text-white transition-colors"
                  >
                    Read The Complete Enrollment Guide <FaArrowRight className="ml-2 text-[10px]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Curriculum Checklist */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-reho-cobalt-600 bg-reho-cobalt-50 px-3 py-1 rounded-full border border-reho-cobalt-200 inline-block mb-3">
                  Comprehensive Curriculum
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-reho-navy-900 tracking-tight">
                  Learn, Drive, Excel!
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Every driver training course is structured according to statutory requirements and international defensive standards.
                </p>
              </div>

              <div className="space-y-3">
                {curriculumChecklist.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-3 p-3 rounded-lg bg-slate-50 hover:bg-slate-100/80 transition-colors border border-slate-100"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 text-xs">
                      ✓
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center space-x-4">
                <Link
                  to="/driving-school/courses"
                  className="px-6 py-3 rounded-btn font-bold text-xs uppercase tracking-wider bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white shadow-sm transition-colors"
                >
                  Take a look at our courses
                </Link>
                <Link
                  to="/driving-school/register"
                  className="px-6 py-3 rounded-btn font-bold text-xs uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  Register Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SECOND HERO BANNER ("Elevate Your Driving Skills") */}
      <section className="py-16 bg-gradient-to-r from-reho-navy-950 to-reho-navy-900 text-white relative overflow-hidden border-t border-b border-reho-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-reho-gold-400">
                Direct Help & Enquiries
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                Elevate Your Driving Skills with Expert Guidance
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Ready to commence your lessons or have questions about license categories? Speak directly with our admissions desk today.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <a
                href="tel:0243744631"
                className="w-full sm:w-auto px-6 py-3.5 rounded-btn bg-reho-gold-500 hover:bg-reho-gold-400 text-reho-navy-950 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center shadow-md"
              >
                <FaPhoneAlt className="mr-2 text-xs" /> Call: 024 374 4631
              </a>

              <a
                href="https://wa.me/233243744631?text=Hello%20Rehotech,%20I%20would%20like%20to%20register%20for%20a%20driving%20course."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-btn bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center shadow-md"
              >
                <FaWhatsapp className="mr-2 text-base" /> WhatsApp Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR PROGRAMS & COURSES CATALOG */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-reho-cobalt-600 bg-reho-cobalt-50 px-3 py-1 rounded-full border border-reho-cobalt-200 inline-block mb-3">
              Official Course Offerings
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-reho-navy-900 tracking-tight">
              Tailored Training Programs
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              From absolute novice to commercial fleet upgrading, choose the program suited to your exact schedule and license needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 6).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/driving-school/courses"
              className="inline-flex items-center px-6 py-3 rounded-btn font-bold text-xs uppercase tracking-wider text-reho-cobalt-600 bg-white border border-reho-cobalt-200 hover:bg-reho-cobalt-50 transition-colors shadow-sm"
            >
              View Full Course Breakdown & Requirements <FaArrowRight className="ml-2 text-xs" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6: TRANSPARENT PRICING TIERS */}
      <section className="py-20 bg-white border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 inline-block mb-3">
              Zero Hidden Surprises
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-reho-navy-900 tracking-tight">
              Transparent Tuition & Package Fees
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Clear baseline prices including classroom theory, dual-control car time, and direct Mobile Money settlement.
            </p>
          </div>

          <PackageTable packages={packages} />
        </div>
      </section>

      {/* SECTION 7: 5-STEP LICENSING PROCESS */}
      <LicensingProcessSteps />

      {/* SECTION 8: VERIFIED SOCIAL PROOF */}
      <TestimonialCarousel />

      {/* SECTION 9: FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block mb-3">
              Got Questions?
            </span>
            <h2 className="text-3xl font-display font-extrabold text-reho-navy-900 tracking-tight">
              Driving School FAQs
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Everything you need to know about DVLA licensing requirements, eye tests, Zoom theory, and payments.
            </p>
          </div>

          <FAQAccordion limit={4} />

          <div className="mt-8 text-center">
            <Link
              to="/driving-school/faq"
              className="text-xs font-bold text-reho-cobalt-600 hover:underline inline-flex items-center"
            >
              View all frequently asked questions <FaArrowRight className="ml-1 text-[10px]" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 10: BOTTOM CALL TO ACTION STRIP */}
      <section className="py-16 bg-reho-navy-950 text-white border-t border-reho-navy-800 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-5">
          <div className="inline-block p-3 rounded-2xl bg-reho-cobalt-600 text-white text-2xl mb-2">
            <FaUserGraduate />
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Ready to Get Behind The Wheel?
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Join hundreds of confident drivers across Accra and Kumasi. Enrolment takes less than 2 minutes online.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/driving-school/register"
              className="w-full sm:w-auto px-8 py-3.5 rounded-btn bg-reho-gold-500 hover:bg-reho-gold-400 text-reho-navy-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-glow-gold"
            >
              Start Registration Today
            </Link>
            <a
              href="https://wa.me/233243744631"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-btn bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center"
            >
              <FaWhatsapp className="mr-2 text-base" /> Chat with Admissions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
