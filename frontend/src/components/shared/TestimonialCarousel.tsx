import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_TESTIMONIALS } from '../../graphql/queries';
import { TESTIMONIALS_DATA, Testimonial } from '../../graphql/mockData';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export const TestimonialCarousel: React.FC = () => {
  const { data } = useQuery(GET_TESTIMONIALS);
  const testimonials: Testimonial[] = data?.testimonials || TESTIMONIALS_DATA;
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? testimonials.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === testimonials.length - 1 ? 0 : prevIdx + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-14 bg-white border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="mb-8">
          <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
            Verified Reviews
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
            Student Feedback
          </h2>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 relative">
          <div className="flex items-center gap-1 text-blue-700 mb-3 text-xs">
            {[...Array(current.rating)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          <p className="text-gray-800 text-sm sm:text-base leading-relaxed mb-6 font-normal">
            "{current.comment}"
          </p>

          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <div>
              <h4 className="font-bold text-gray-900 text-xs sm:text-sm">{current.name}</h4>
              <p className="text-[11px] text-gray-400">
                {current.role} • {current.location}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center text-gray-500 hover:text-blue-700 hover:border-blue-700 transition"
                aria-label="Previous review"
              >
                <FaChevronLeft className="text-[10px]" />
              </button>
              <button
                onClick={next}
                className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center text-gray-500 hover:text-blue-700 hover:border-blue-700 transition"
                aria-label="Next review"
              >
                <FaChevronRight className="text-[10px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
