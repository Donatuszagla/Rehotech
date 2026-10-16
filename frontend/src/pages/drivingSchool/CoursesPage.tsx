import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_COURSES } from '../../graphql/queries';
import { COURSES_DATA, Course } from '../../graphql/mockData';
import { CourseCard } from '../../components/division/CourseCard';
import { CourseCardSkeleton } from '../../components/shared/SkeletonLoaders';
import { ScrollReveal } from '../../components/shared/ScrollReveal';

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
    <div className="bg-gray-50 min-h-screen">
      {/* ── Hero Banner with Photo ─────────────────────────────────────── */}
      <section className="relative py-20 bg-gray-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center animate-kenburns"
          style={{ backgroundImage: "url('/images/hero-lesson.jpg')" }}
        />
        <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-900/60 border border-blue-400/30 px-3.5 py-1 rounded-full inline-block mb-3">
            Accredited Driving Curriculum
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-3">
            Professional Driver Training Courses
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            From absolute beginner basics to commercial licensing and defensive skill polishing, choose a program designed to get you safely licensed on Ghanaian roads.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Courses Grid with Photos / Skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <CourseCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <ScrollReveal direction="up">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* ── Parallax Break (Step Ahead Style) ─────────────────────────── */}
        <section
          className="parallax-bg relative py-16 text-white my-12 rounded-xl overflow-hidden text-center"
          style={{ backgroundImage: "url('/images/parallax-fleet.jpg')" }}
        >
          <div className="absolute inset-0 bg-blue-950/85" />
          <div className="relative z-10 max-w-3xl mx-auto px-6">
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">
              Need Help Choosing the Right Course?
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl mx-auto">
              Our admissions team will assess your current experience level and recommend the most effective training package.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/driving-school/register"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded text-xs transition"
              >
                Register Online
              </Link>
              <a
                href="https://wa.me/233243744631"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded text-xs transition"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* 3 Pillars */}
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl font-bold text-gray-900">
              Every Course Includes 3 Key Elements
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Required by DVLA standards to ensure you become a safe, licensed driver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-5 rounded bg-gray-50 border border-gray-100">
              <span className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-sm mx-auto mb-3">
                1
              </span>
              <h4 className="font-bold text-sm text-gray-900 mb-1">
                Theory ( Zoom / In person )
              </h4>
              <p className="text-xs text-gray-600">
                Covers road safety signs, highway code, and computerized DVLA mock test preparation.
              </p>
            </div>

            <div className="p-5 rounded bg-gray-50 border border-gray-100">
              <span className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-sm mx-auto mb-3">
                2
              </span>
              <h4 className="font-bold text-sm text-gray-900 mb-1">
                Certified Medical Eye Testing
              </h4>
              <p className="text-xs text-gray-600">
                Official vision test conducted on-site to verify visual acuity and color perception.
              </p>
            </div>

            <div className="p-5 rounded bg-gray-50 border border-gray-100">
              <span className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-sm mx-auto mb-3">
                3
              </span>
              <h4 className="font-bold text-sm text-gray-900 mb-1">
                In-Car Practical Training
              </h4>
              <p className="text-xs text-gray-600">
                One-on-one sessions in modern training fleet vehicles with certified instructors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
