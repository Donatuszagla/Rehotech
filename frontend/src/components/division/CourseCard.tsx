import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../../graphql/mockData';
import { FaClock, FaVideo, FaCar, FaCheckCircle, FaArrowRight } from 'react-icons/fa';

export const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  return (
    <div className="bg-white rounded-card shadow-ambient border border-slate-200/80 hover:border-reho-cobalt-300 hover:shadow-ambient-lg transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      <div>
        {/* Top Header */}
        <div className="p-6 border-b border-slate-100 bg-gradient-to-br from-slate-50 to-white">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono font-bold text-reho-cobalt-600 bg-reho-cobalt-50 px-2.5 py-0.5 rounded">
              {course.code}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
              {course.category}
            </span>
          </div>

          <h3 className="text-xl font-bold text-reho-navy-900 group-hover:text-reho-cobalt-600 transition-colors">
            {course.title}
          </h3>

          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            {course.summary}
          </p>
        </div>

        {/* Course Metrics */}
        <div className="grid grid-cols-3 gap-2 px-6 py-3 bg-slate-50/70 border-b border-slate-100 text-[11px] font-semibold text-slate-600">
          <div className="flex items-center space-x-1.5">
            <FaClock className="text-reho-cobalt-600 shrink-0" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <FaVideo className="text-amber-500 shrink-0" />
            <span>{course.theoryHours}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <FaCar className="text-emerald-500 shrink-0" />
            <span>{course.practicalHours}</span>
          </div>
        </div>

        {/* Curriculum Highlights */}
        <div className="p-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Core Curriculum Highlights
          </h4>
          <ul className="space-y-2 text-xs text-slate-700">
            {course.curriculum.slice(0, 4).map((item, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <FaCheckCircle className="text-emerald-500 text-[11px] mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Footer / Actions */}
      <div className="p-6 pt-0 mt-auto border-t border-slate-100 flex items-center justify-between gap-3 bg-slate-50/30">
        <span className="text-[11px] font-semibold text-slate-500 italic truncate max-w-[150px]">
          {course.certification}
        </span>
        <Link
          to={`/driving-school/register?course=${course.id}`}
          className="inline-flex items-center text-xs font-bold text-white bg-reho-cobalt-600 hover:bg-reho-cobalt-700 px-4 py-2 rounded-btn transition-colors shadow-sm"
        >
          Enroll Now <FaArrowRight className="ml-1.5 text-[10px]" />
        </Link>
      </div>
    </div>
  );
};
