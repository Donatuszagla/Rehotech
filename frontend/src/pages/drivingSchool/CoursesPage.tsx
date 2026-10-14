import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_COURSES } from '../../graphql/queries';
import { COURSES_DATA, Course } from '../../graphql/mockData';
import { CourseCard } from '../../components/division/CourseCard';
import { FaGraduationCap, FaFilter, FaCheckCircle, FaCar, FaClock } from 'react-icons/fa';

export const CoursesPage: React.FC = () => {
  const { data } = useQuery(GET_COURSES);
  const courses: Course[] = data?.courses || COURSES_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Beginner', 'Advanced', 'Specialized', 'Commercial'];

  const filteredCourses =
    selectedCategory === 'All'
      ? courses
      : courses.filter((c) => c.category === selectedCategory);

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Page Banner */}
        <div className="bg-reho-navy-950 text-white rounded-card shadow-ambient-lg p-8 sm:p-12 mb-12 border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-reho-cobalt-600/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-reho-gold-400 bg-reho-gold-500/10 px-3 py-1 rounded-full border border-reho-gold-500/20 inline-block mb-3">
              Driver Curriculum & Courses
            </span>
            <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight mb-3">
              Professional Driver Training Catalog
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Designed with strict adherence to DVLA standards, Ghana Highway Codes, and defensive road navigation. Choose a track tailored to your current driving ability.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <FaFilter className="text-reho-cobalt-600" />
            <span>Filter By Category:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-reho-cobalt-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* 3 Core Components Callout */}
        <div className="bg-white rounded-card shadow-ambient border border-slate-200 p-8 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl font-bold text-reho-navy-900">
              The 3 Pillars of Every Rehotech Course
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              As mandated by DVLA regulations and corporate training standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 bg-reho-cobalt-50 text-reho-cobalt-600 rounded-xl flex items-center justify-center mx-auto mb-3 text-xl">
                1
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1">
                Theory Training (Zoom & Physical)
              </h4>
              <p className="text-xs text-slate-600">
                Delivered via live Zoom classrooms and in-person lectures. All applicants, including experienced drivers, complete theory to prepare for the written test.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mx-auto mb-3 text-xl">
                2
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1">
                Certified Medical Eye Testing
              </h4>
              <p className="text-xs text-slate-600">
                Conducted with certified optometry standards on-site or via accredited partners to verify visual acuity, color perception, and peripheral fields.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-3 text-xl">
                3
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1">
                Practical Wheel Training & Assessment
              </h4>
              <p className="text-xs text-slate-600">
                One-on-one sessions on our dual-control car fleet with certified instructors, culminating in mock road assessments prior to the official DVLA test.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
