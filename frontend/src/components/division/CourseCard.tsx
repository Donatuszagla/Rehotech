import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../../graphql/mockData';
import { FaClock, FaCheck, FaArrowRight } from 'react-icons/fa';

export const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col justify-between hover:border-blue-700 hover:shadow-md transition">
      <div>
        <div className="flex items-center justify-between mb-3 text-xs">
          <span className="font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
            {course.code}
          </span>
          <span className="text-gray-500 font-medium">{course.category}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{course.summary}</p>

        <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 pb-4 border-b border-gray-100">
          <span className="flex items-center gap-1">
            <FaClock className="text-blue-700" /> {course.duration}
          </span>
          <span>• Theory: {course.theoryHours}</span>
          <span>• Practical: {course.practicalHours}</span>
        </div>

        <div className="mb-6">
          <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
            What you will learn:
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
        <span className="text-xs text-gray-500">{course.certification}</span>
        <Link
          to={`/driving-school/register?course=${course.id}`}
          className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2 rounded transition"
        >
          Register <FaArrowRight className="text-[10px]" />
        </Link>
      </div>
    </div>
  );
};
