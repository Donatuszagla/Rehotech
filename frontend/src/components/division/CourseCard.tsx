import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../../graphql/mockData';
import { FaArrowRight } from 'react-icons/fa';

const courseImages: Record<string, string> = {
  'course-beginner-license': '/images/ghana-driving-hero-lhd.jpg',
  'course-beginner-no-license': '/images/ghana-driving-cockpit-lhd.jpg',
  'course-polish-license': '/images/ghana-driving-maneuver-yard.jpg',
  'course-polish-no-license': '/images/ghana-theory-classroom.jpg',
  'course-executive': '/images/ghana-fleet-facility.jpg',
  'course-license-only': '/images/ghana-graduate-license.jpg',
};

export const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  const image = courseImages[course.id] || '/images/ghana-driving-hero-lhd.jpg';

  return (
    <div className="flex flex-col justify-between bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-blue-700 hover:shadow-md transition-all duration-300 group h-full">
      {/* ── Image & Badges ── */}
      <div className="w-full h-48 overflow-hidden relative shrink-0 bg-gray-100">
        <img
          src={image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="text-xs font-semibold text-white bg-gray-900/80 backdrop-blur-sm px-2.5 py-1 rounded">
            {course.code}
          </span>
        </div>
        {course.isPopular && (
          <div className="absolute top-3 right-3">
            <span className="text-xs font-semibold text-white bg-blue-700 px-2.5 py-1 rounded shadow-sm">
              Popular
            </span>
          </div>
        )}
      </div>

      {/* ── Content Body ── */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider block mb-1">
            {course.category}
          </span>

          <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors mb-2 line-clamp-1">
            {course.title}
          </h3>

          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-4">
            {course.summary}
          </p>

          {/* Key Course Specifications */}
          <div className="grid grid-cols-2 gap-3 py-3 border-y border-gray-100 mb-4 text-xs">
            <div>
              <span className="text-gray-400 block font-medium">Duration</span>
              <span className="text-gray-800 font-semibold">{course.duration}</span>
            </div>
            <div>
              <span className="text-gray-400 block font-medium">Practical Hours</span>
              <span className="text-gray-800 font-semibold">{course.practicalHours}</span>
            </div>
          </div>
        </div>

        {/* ── Pricing & Enrollment CTA ── */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-xs text-gray-500 block">Tuition Fee</span>
            <span className="text-base sm:text-lg font-extrabold text-gray-900">
              {course.price ? `GHC ${course.price.toLocaleString()}` : 'Free Consultation'}
            </span>
          </div>

          <Link
            to={`/driving-school/register?course=${course.id}`}
            className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded transition shadow-sm"
          >
            <span>Enroll Now</span>
            <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
