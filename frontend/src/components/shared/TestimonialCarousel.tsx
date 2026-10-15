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
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            Student Reviews
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3 mb-2">
            What Our Students Say
          </h2>
          <p className="text-gray-600 text-sm">
            Read feedback from past students who trained and earned their licenses with us.
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 sm:p-10 relative">
          <div className="flex items-center gap-1 text-yellow-500 mb-4 text-sm">
            {[...Array(current.rating)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          <p className="text-gray-800 text-base sm:text-lg italic leading-relaxed mb-6">
            "{current.comment}"
          </p>

          <div className="flex items-center justify-between border-t border-gray-200 pt-4">
            <div>
              <h4 className="font-bold text-gray-900 text-sm">{current.name}</h4>
              <p className="text-xs text-gray-500">
                {current.role} • {current.location}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="w-9 h-9 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-white hover:text-blue-700 transition"
                aria-label="Previous review"
              >
                <FaChevronLeft className="text-xs" />
              </button>
              <button
                onClick={next}
                className="w-9 h-9 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-white hover:text-blue-700 transition"
                aria-label="Next review"
              >
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
