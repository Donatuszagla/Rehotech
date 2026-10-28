import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@apollo/client';
import { GET_COURSES } from '../../graphql/queries';
import { COURSES_DATA, Course } from '../../graphql/mockData';
import { CourseCard } from '../../components/division/CourseCard';
import { CourseCardSkeleton } from '../../components/shared/SkeletonLoaders';

export const CoursesPage: React.FC = () => {
  const { data, loading } = useQuery(GET_COURSES);
  const courses: Course[] = data?.courses || COURSES_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Beginner', 'Advanced', 'Specialized', 'Executive', 'Commercial'];

  const filteredCourses =
    selectedCategory === 'All'
      ? courses
      : courses.filter((c) => c.category === selectedCategory);

  return (
    <div className="bg-white min-h-screen">
      {/* ── 1. HERO SECTION WITH DIAGONAL TRAPEZIUM DIVISION & FRAMER MOTION ── */}
      <section className="bg-white border-b border-gray-100 py-12 sm:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Accredited Syllabus • Accra &amp; Kumasi
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Driver Training Courses
              </h1>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">
                From complete beginner driving to commercial licensing and defensive road safety, choose a course tailored to your schedule.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <Link
                  to="/driving-school/register"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded transition shadow-sm hover:-translate-y-0.5"
                >
                  Register Online
                </Link>
                <Link
                  to="/driving-school/packages"
                  className="border border-gray-300 text-gray-700 font-semibold text-sm px-5 py-3 rounded hover:border-gray-400 transition hover:-translate-y-0.5"
                >
                  View Tuition Fees
                </Link>
              </div>
            </motion.div>

            {/* Right Media: Diagonal Division Trapezium Shape */}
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
                className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[300px] sm:h-[360px] w-full trapezium-right bg-gray-50"
              >
                <img
                  src="/images/ghana-driving-cockpit-lhd.jpg"
                  alt="Rehotech Student Driver Left-Hand Drive Training in Ghana"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 sm:left-4 bg-white border border-gray-200 rounded-xl p-3 shadow-md animate-float flex items-center gap-2.5 z-10">
                <div className="w-8 h-8 rounded-full border border-blue-200 text-blue-700 flex items-center justify-center font-bold text-xs">
                  ★
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">DVLA Accredited</div>
                  <div className="text-[10px] text-gray-400">Class B, C, D &amp; E</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-700 hover:text-blue-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Square Center-Aligned Courses Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <CourseCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14 justify-center">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}

        {/* Clean Callout Card */}
        <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 bg-white max-w-3xl mx-auto text-center">
          <h3 className="text-lg font-bold text-gray-900 mb-1.5">
            Need Guidance Choosing the Right Program?
          </h3>
          <p className="text-xs text-gray-500 mb-4 max-w-xl mx-auto leading-relaxed">
            Our admissions counselors will review your previous driving experience and recommend the most effective training package.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              to="/driving-school/register"
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-5 py-2.5 rounded transition shadow-sm"
            >
              Register Online
            </Link>
            <a
              href="https://wa.me/233243744631"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 text-gray-700 font-semibold text-xs px-4 py-2.5 rounded hover:border-gray-400 transition"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
