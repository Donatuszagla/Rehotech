import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../../graphql/mockData';
import { FaClock, FaCheck, FaArrowRight } from 'react-icons/fa';

const courseImages: Record<string, string> = {
  'course-beginner-license': '/images/hero-lesson.jpg',
  'course-beginner-no-license': '/images/in-car.jpg',
  'course-polish-license': '/images/license-success.jpg',
  'course-polish-no-license': '/images/parallax-fleet.jpg',
  'course-executive': '/images/parallax-fleet.jpg',
  'course-license-only': '/images/license-success.jpg',
};

export const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  const image = courseImages[course.id] || '/images/hero-lesson.jpg';

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col justify-between hover:border-blue-700 hover:shadow-md transition group">
      {/* Photo Header */}
      <div className="h-44 overflow-hidden relative">
        <img
          src={image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 px-3 flex items-center justify-between gap-2 w-full">
          <span className="font-semibold text-xs text-white bg-blue-700/90 backdrop-blur-sm px-2.5 py-1 rounded">
            {course.code}
          </span>
          <span className="text-xs text-white bg-gray-900/80 backdrop-blur-sm px-2.5 py-1 rounded">
            {course.category}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
              {course.title}
            </h3>
            {course.price && (
              <span className="text-sm font-extrabold text-blue-700 shrink-0 bg-blue-50 px-2.5 py-1 rounded">
                GH₵ {course.price.toLocaleString()}
              </span>
            )}
          </div>
          <p className="text-gray-600 text-xs sm:text-sm mb-4 leading-relaxed line-clamp-2">
            {course.summary}
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-4 pb-4 border-b border-gray-100">
            <span className="flex items-center gap-1 font-semibold text-gray-700">
              <FaClock className="text-blue-700" /> {course.duration}
            </span>
            <span>• {course.theoryHours}</span>
            <span>• {course.practicalHours}</span>
          </div>

          <div className="mb-6">
            <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
              Curriculum Includes:
            </h4>
            <ul className="space-y-1.5 text-xs text-gray-600">
              {course.curriculum.slice(0, 3).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <FaCheck className="text-blue-700 mt-0.5 text-[10px] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-[11px] text-gray-500 truncate max-w-[140px]">{course.certification}</span>
          <Link
            to={`/driving-school/register?course=${course.id}`}
            className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2 rounded transition"
          >
            Register <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
      </div>
    </div>
  );
};
