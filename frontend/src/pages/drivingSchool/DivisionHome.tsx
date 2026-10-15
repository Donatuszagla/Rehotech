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
import { FaPhoneAlt, FaWhatsapp, FaCheck, FaArrowRight } from 'react-icons/fa';

export const DivisionHome: React.FC = () => {
  const { data: coursesData } = useQuery(GET_COURSES);
  const { data: packagesData } = useQuery(GET_PACKAGES);

  const courses: Course[] = coursesData?.courses || COURSES_DATA;
  const packages: PackageTier[] = packagesData?.packages || PACKAGES_DATA;

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-blue-800 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <span className="inline-block bg-blue-900 text-blue-200 text-xs font-semibold px-3 py-1 rounded mb-4 uppercase tracking-wider">
              DVLA Accredited Driver Training
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
              Learn to Drive Confidently & Get Your Driver's License
            </h1>
            <p className="text-blue-100 text-base sm:text-lg mb-8 leading-relaxed">
              Join Rehotech Driving School in Accra and Kumasi. We offer defensive driving training, live Zoom theory classes, eye testing, and dual-control vehicles (Manual & Automatic).
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/driving-school/register"
                className="bg-white text-blue-900 hover:bg-gray-100 font-bold px-6 py-3 rounded text-sm transition"
              >
                Register Online
              </Link>
              <Link
                to="/driving-school/courses"
                className="border border-blue-300 text-white hover:bg-blue-700 font-semibold px-6 py-3 rounded text-sm transition"
              >
                View Courses & Fees
              </Link>
              <a
                href="https://wa.me/233243744631"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-3 rounded text-sm transition"
              >
                <FaWhatsapp className="text-base" /> WhatsApp Us
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-blue-700 flex flex-wrap items-center gap-6 text-xs text-blue-200">
              <span>✓ Certified Instructors</span>
              <span>✓ Evening Zoom Theory</span>
              <span>✓ Dual-Control Fleet</span>
              <span>✓ High DVLA Pass Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Key Pillars */}
      <TrustCardsStrip />

      {/* About / Why Choose Us */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
                Why Choose Rehotech
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-4">
                Quality Driver Education Tailored to Your Schedule
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Whether you have never sat behind a steering wheel before or need a refresher to boost your road confidence, our structured curriculum teaches safe, defensive driving for Ghanaian roads.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  'Live theory classes via Zoom so you can learn comfortably from home or work',
                  'In-house certified eye test for DVLA medical clearance',
                  'One-on-one practical driving sessions in air-conditioned dual-control vehicles',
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

              <div className="flex items-center gap-4">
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

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Training Centers</h3>
              <div className="space-y-4 text-sm text-gray-700">
                <div className="pb-4 border-b border-gray-200">
                  <h4 className="font-bold text-gray-900">Accra Training Center</h4>
                  <p className="text-gray-600 text-xs mt-1">
                    East Legon / UPSA Road, Greater Accra. Theory via Zoom and physical driving routes in Accra East & West.
                  </p>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <h4 className="font-bold text-gray-900">Kumasi Campus (Headquarters)</h4>
                  <p className="text-gray-600 text-xs mt-1">
                    Ahodwo / Danyame Road, Kumasi, Ashanti Region. Full dual-control vehicle fleet and eye test center.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Working Hours</h4>
                  <p className="text-gray-600 text-xs mt-1">
                    Monday – Friday: 7:00 AM – 6:00 PM<br />
                    Saturday: 7:00 AM – 5:00 PM<br />
                    Sunday: Special scheduled practical sessions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Package Pricing */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
              Tuition & Pricing
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-2">
              Transparent Package Fees
            </h2>
            <p className="text-gray-600 text-sm">
              All prices include Zoom theory classes, in-car practical hours, and study materials. No hidden charges.
            </p>
          </div>

          <PackageTable packages={packages} />
        </div>
      </section>

      {/* 5-Step Roadmap */}
      <LicensingProcessSteps />

      {/* Testimonials */}
      <TestimonialCarousel />

      {/* FAQs */}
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

      {/* Bottom CTA Banner */}
      <section className="py-12 bg-blue-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Ready to Start Your Driving Journey?
          </h2>
          <p className="text-blue-100 text-sm mb-6">
            Register online today or speak with our admissions desk to select your preferred schedule.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/driving-school/register"
              className="bg-white text-blue-900 hover:bg-gray-100 font-bold px-6 py-3 rounded text-sm transition"
            >
              Register Now
            </Link>
            <a
              href="tel:0243744631"
              className="border border-blue-300 text-white hover:bg-blue-700 font-semibold px-6 py-3 rounded text-sm transition"
            >
              Call Us: 024 374 4631
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
