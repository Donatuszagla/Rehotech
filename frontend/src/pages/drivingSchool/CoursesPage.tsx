import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_COURSES } from '../../graphql/queries';
import { COURSES_DATA, Course } from '../../graphql/mockData';
import { CourseCard } from '../../components/division/CourseCard';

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
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Banner */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            Driver Training Programs
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3 mb-2">
            Our Driving Courses
          </h1>
          <p className="text-gray-600 text-sm">
            Choose a course suited to your experience level. All programs follow official DVLA standards with live Zoom theory and practical driving sessions.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-700 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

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
                Theory Classes (Zoom & In-Person)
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
                One-on-one sessions in air-conditioned dual-control vehicles with certified instructors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
