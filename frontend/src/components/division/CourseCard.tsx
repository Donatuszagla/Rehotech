import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Course } from '../../graphql/mockData';
import { FaClock, FaArrowRight } from 'react-icons/fa';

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
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-between text-left items-start bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-blue-700 hover:shadow-md transition-all duration-300 group w-full"
    >
      {/* ── Full Width Image ── */}
      <div className="w-full h-48 sm:h-52 overflow-hidden relative shrink-0">
        <img
          src={image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="text-[10px] font-semibold text-white bg-gray-900/80 backdrop-blur-sm px-2.5 py-1 rounded">
            {course.code}
          </span>
        </div>
      </div>

      {/* ── Left-Aligned Information ── */}
      <div className="p-5 sm:p-6 w-full flex-1 flex flex-col justify-between items-start text-left">
        <div className="w-full">
          <span className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider block mb-1">
            {course.category}
          </span>

          <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors mb-1.5 line-clamp-1 text-left">
            {course.title}
          </h3>

          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-3 text-left">
            {course.summary}
          </p>

          <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-600 mb-4 pb-3 border-b border-gray-100 text-left">
            <span className="inline-flex items-center gap-1 font-medium text-gray-700">
              <FaClock className="text-blue-700 text-xs" /> {course.duration}
            </span>
            {course.price && (
              <span className="font-extrabold text-gray-900 text-sm sm:text-base">
                • GH₵ {course.price.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {/* ── Left-Aligned CTA Button ── */}
        <div className="w-full pt-2 border-t border-gray-100 flex items-center justify-start">
          <Link
            to={`/driving-school/register?course=${course.id}`}
            className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold py-2.5 px-5 rounded transition shadow-sm"
          >
            <span>Select Course</span>
            <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
