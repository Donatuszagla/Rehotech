import React, { useState, useEffect } from 'react';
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
import { AnimatedRoadwayCar } from '../../components/division/AnimatedRoadwayCar';
import { ScrollReveal } from '../../components/shared/ScrollReveal';
import { CourseCardSkeleton, PackageCardSkeleton } from '../../components/shared/SkeletonLoaders';
import { FaPhoneAlt, FaWhatsapp, FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export const DivisionHome: React.FC = () => {
  const { data: coursesData, loading: coursesLoading } = useQuery(GET_COURSES);
  const { data: packagesData, loading: packagesLoading } = useQuery(GET_PACKAGES);

  const courses: Course[] = coursesData?.courses || COURSES_DATA;
  const packages: PackageTier[] = packagesData?.packages || PACKAGES_DATA;

  // ── Hero Animated Slider State ──────────────────────────────────────────
  const heroSlides = [
    {
      image: '/images/hero-lesson.jpg',
      tagline: 'Rehotech — Your Journey, Our Commitment.',
      title: 'Learn to Drive Confidently & Get Your Driver’s License',
      subtitle:
        'Professional in-car practical training, Theory ( Zoom / In person ), and certified eye testing in Accra and Kumasi.',
      ctaText: 'Register Online',
      ctaLink: '/driving-school/register',
    },
    {
      image: '/images/parallax-fleet.jpg',
      tagline: 'Modern Training Fleet',
      title: 'State-of-the-Art Training Grounds & Certified Vehicles',
      subtitle:
        'Learn in modern manual or automatic vehicles with accredited, patient driving instructors committed to zero-stress road safety.',
      ctaText: 'Explore Packages',
      ctaLink: '/driving-school/packages',
    },
    {
      image: '/images/in-car.jpg',
      tagline: 'Step-by-Step Patient Instruction',
      title: 'Master Road Safety, Defensive Driving & Parking Skills',
      subtitle:
        'From three-point turns and hill starts to busy roundabout navigation, our structured syllabus prepares you to pass your DVLA exam on your first try.',
      ctaText: 'View All Courses',
      ctaLink: '/driving-school/courses',
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const prevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <div className="bg-white">
      {/* ── 1. ANIMATED HERO SLIDER WITH KEN-BURNS ZOOM ─────────────────── */}
      <section className="relative h-[560px] sm:h-[620px] lg:h-[660px] overflow-hidden bg-gray-900 text-white">
        {heroSlides.map((slide, idx) => {
          const isCurrent = idx === activeSlide;
          return (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${isCurrent ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                }`}
            >
              {/* Background Image with Ken Burns Zoom Effect */}
              <div
                className={`absolute inset-0 bg-cover bg-center ${isCurrent ? 'animate-kenburns' : ''
                  }`}
                style={{ backgroundImage: `url(${slide.image})` }}
              />

              {/* Dark Gradient Overlay for Maximum Text Legibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-950/80 to-slate-900/60" />

              {/* Slide Content */}
              <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-8 flex flex-col justify-center">
                <div className="max-w-2xl space-y-4">
                  <span className="inline-block bg-blue-700 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded shadow-sm">
                    {slide.tagline}
                  </span>

                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white drop-shadow-sm">
                    {slide.title}
                  </h1>

                  <p className="text-blue-100 text-sm sm:text-base sm:leading-relaxed max-w-xl drop-shadow">
                    {slide.subtitle}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      to={slide.ctaLink}
                      className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3.5 rounded text-sm transition shadow-md"
                    >
                      {slide.ctaText}
                    </Link>
                    <Link
                      to="/driving-school/courses"
                      className="bg-white/10 hover:bg-white/20 text-white border border-white/40 font-semibold px-6 py-3.5 rounded text-sm transition backdrop-blur-sm"
                    >
                      Courses & Fees
                    </Link>
                    <a
                      href="https://wa.me/233243744631"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-3.5 rounded text-sm transition shadow-md"
                    >
                      <FaWhatsapp className="text-base" /> WhatsApp
                    </a>
                  </div>

                  <div className="pt-6 border-t border-white/20 flex flex-wrap items-center gap-6 text-xs text-blue-200">
                    <span>✓ DVLA Certified Instructors</span>
                    <span>✓ Modern Training Fleet</span>
                    <span>✓ High First-Time Pass Rate</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Slider Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition border border-white/20"
          aria-label="Previous slide"
        >
          <FaChevronLeft className="text-xs" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition border border-white/20"
          aria-label="Next slide"
        >
          <FaChevronRight className="text-xs" />
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className={`h-2.5 rounded-full transition-all ${activeSlide === i ? 'w-8 bg-blue-500' : 'w-2.5 bg-white/50 hover:bg-white/80'
                }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ── 2. TRUST CARDS STRIP ────────────────────────────────────────── */}
      <TrustCardsStrip />

      {/* ── 2B. INTERACTIVE ANIMATED ROADWAY CAR OVERVIEW ──────────────── */}
      <AnimatedRoadwayCar />

      {/* ── 3. ABOUT / PHOTO HIGHLIGHT SECTION ──────────────────────────── */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
                Why Choose Rehotech
              </span>
              <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                Quality Driver Education Tailored to Your Schedule
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Whether you have never sat behind a steering wheel before or need a refresher to boost your road confidence, our structured curriculum teaches safe, defensive driving for Ghanaian roads.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  'Theory ( Zoom / In person ) allowing flexible learning options',
                  'In-house certified eye test for DVLA medical clearance',
                  'One-on-one practical driving sessions in modern certified training vehicles',
                  'Mock DVLA computerized exams to ensure you pass on your first attempt',
                  'Flexible payment with Ghana Mobile Money in convenient installments',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold">
                      ✓
                    </span>
                    <span className="text-sm text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  to="/driving-school/register"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded transition"
                >
                  Enroll Today
                </Link>
                <a
                  href="tel:0243744631"
                  className="text-gray-700 font-semibold text-sm hover:text-blue-700 inline-flex items-center gap-2"
                >
                  <FaPhoneAlt className="text-blue-700 text-xs" /> Call: 024 374 4631
                </a>
              </div>
            </div>

            {/* Right Photo Card with Floating Badge */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200 group">
                <img
                  src="/images/in-car.jpg"
                  alt="In-Car Driving Lesson at Rehotech"
                  className="w-full h-[360px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-5 -left-4 sm:left-6 bg-white border border-gray-200 rounded-lg p-4 shadow-xl max-w-xs flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center text-xl shrink-0 font-bold">
                  ★
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Certified Modern Training Fleet</h4>
                  <p className="text-xs text-gray-500">Manual & Automatic options in Accra & Kumasi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. PARALLAX FIXED-BACKGROUND SECTION (STEP AHEAD STYLE) ─────── */}
      <section
        className="parallax-bg relative py-24 sm:py-28 text-white my-10"
        style={{ backgroundImage: "url('/images/parallax-fleet.jpg')" }}
      >
        {/* Dark Blue Overlay */}
        <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-300 bg-blue-900/60 border border-blue-400/30 px-3.5 py-1 rounded-full inline-block mb-4">
            Trusted by Learners Across Ghana
          </span>

          <h2 className=" text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 max-w-3xl mx-auto leading-tight">
            Saving Lives Through Quality Driver Education
          </h2>

          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Our training fleet is maintained to high professional safety standards. You learn with confidence and zero anxiety under the guidance of DVLA-certified senior instructors.
          </p>

          {/* 4 Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-10">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-5 rounded-lg pro-subtle-lift hover:bg-white/20 transition-all cursor-default">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">Top Rated</div>
              <div className="text-xs text-blue-200 font-medium">Proven Pass Rate</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-5 rounded-lg pro-subtle-lift hover:bg-white/20 transition-all cursor-default">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">500+</div>
              <div className="text-xs text-blue-200 font-medium">Licensed Drivers</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-5 rounded-lg pro-subtle-lift hover:bg-white/20 transition-all cursor-default">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">100%</div>
              <div className="text-xs text-blue-200 font-medium">Certified Training Fleet</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-5 rounded-lg pro-subtle-lift hover:bg-white/20 transition-all cursor-default">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">4</div>
              <div className="text-xs text-blue-200 font-medium">Campuses Across Ghana</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/driving-school/register"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3 rounded text-sm transition shadow-lg"
            >
              Register for Training
            </Link>
            <a
              href="tel:0243744631"
              className="bg-white/15 hover:bg-white/25 text-white border border-white/40 font-semibold px-6 py-3 rounded text-sm transition backdrop-blur-sm"
            >
              Call 024 374 4631
            </a>
          </div>
        </div>
      </section>

      {/* ── 5. POPULAR COURSES ─────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50 border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
                Our Programs
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3">
                Featured Driving Courses
              </h2>
            </div>
            <Link
              to="/driving-school/courses"
              className="text-blue-700 font-semibold text-sm hover:underline inline-flex items-center gap-1.5"
            >
              View all courses <FaArrowRight className="text-xs" />
            </Link>
          </div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <CourseCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <ScrollReveal direction="up">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {courses.slice(0, 3).map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* ── 6. GRADUATE SUCCESS PHOTO SPOTLIGHT ────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="bg-blue-50 border border-blue-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 h-[320px] sm:h-[400px]">
              <img
                src="/images/license-success.jpg"
                alt="Rehotech Driving School Graduate with Official Driver's License"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-white px-3 py-1 rounded border border-blue-200 inline-block">
                Authentic Student Success
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
                “I Passed My DVLA Exam on My First Try with Zero Stress!”
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Our structured 5-step curriculum takes you from basic vehicle control and road signs to real traffic navigation and DVLA road tests. You receive your official driver's license with pride.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/driving-school/register"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded transition"
                >
                  Start Your Enrolment
                </Link>
                <Link
                  to="/driving-school/enrollment-guide"
                  className="text-blue-700 font-semibold text-sm hover:underline"
                >
                  Read How It Works →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. TRANSPARENT PRICING TIERS ───────────────────────────────── */}
      <section className="py-16 bg-gray-50 border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
              Tuition & Pricing
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-2">
              Transparent Package Fees
            </h2>
            <p className="text-gray-600 text-sm">
              All prices include Theory ( Zoom / In person ), in-car practical hours, eye test, and study materials. No hidden charges.
            </p>
          </div>

          {packagesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <PackageCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <ScrollReveal direction="up">
              <PackageTable packages={packages} />
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* ── 8. 5-STEP LICENSING ROADMAP ─────────────────────────────────── */}
      <LicensingProcessSteps />

      {/* ── 9. STUDENT REVIEWS ─────────────────────────────────────────── */}
      <TestimonialCarousel />

      {/* ── 10. FAQS ────────────────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3 mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-sm">
              Quick answers about licenses, schedules, and requirements.
            </p>
          </div>

          <FAQAccordion limit={4} />

          <div className="text-center mt-8">
            <Link
              to="/driving-school/faq"
              className="text-blue-700 font-semibold text-sm hover:underline inline-flex items-center gap-1.5"
            >
              See all frequently asked questions <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 11. SECOND PARALLAX CALL-TO-ACTION SECTION ──────────────────── */}
      <section
        className="parallax-bg relative py-20 text-white text-center"
        style={{ backgroundImage: "url('/images/hero-lesson.jpg')" }}
      >
        <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-8">
          <h2 className=" text-3xl sm:text-4xl font-bold mb-3">
            Ready to Get Behind the Wheel?
          </h2>
          <p className="text-blue-100 text-sm sm:text-base mb-6 max-w-xl mx-auto">
            Online registration takes less than 2 minutes. Choose your course, select your cohort, and start your driving journey today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/driving-school/register"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded text-sm transition shadow-lg"
            >
              Register Online Now
            </Link>
            <a
              href="tel:0243744631"
              className="bg-white/15 hover:bg-white/25 text-white border border-white/40 font-semibold px-6 py-3.5 rounded text-sm transition"
            >
              Call Us: 024 374 4631
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
