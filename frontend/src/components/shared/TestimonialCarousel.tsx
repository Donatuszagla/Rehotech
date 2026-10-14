import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_TESTIMONIALS } from '../../graphql/queries';
import { TESTIMONIALS_DATA, Testimonial } from '../../graphql/mockData';
import { FaStar, FaChevronLeft, FaChevronRight, FaQuoteLeft, FaGoogle } from 'react-icons/fa';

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
    <section className="py-20 bg-slate-50 border-t border-b border-slate-200/60 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-reho-cobalt-600 bg-reho-cobalt-50 px-3.5 py-1 rounded-full mb-3">
            <FaGoogle className="text-reho-cobalt-600" />
            <span>Verified Student Reviews</span>
          </div>
          <h2 className="text-3xl font-display font-extrabold text-reho-navy-900 tracking-tight">
            Trusted by Learners Across Ghana
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-xl mx-auto">
            Real stories from everyday students, corporate executives, and first-time drivers who earned their license with Rehotech.
          </p>
        </div>

        {/* Carousel Card */}
        <div className="relative bg-white rounded-card shadow-ambient-lg border border-slate-200 p-8 sm:p-12 transition-all">
          <FaQuoteLeft className="text-4xl text-reho-cobalt-100 absolute top-6 left-6 -z-0" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            {/* Reviewer Details */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left shrink-0 md:border-r md:border-slate-100 md:pr-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-reho-cobalt-600 to-indigo-600 text-white font-bold text-xl flex items-center justify-center shadow-md mb-3">
                {current.name.charAt(0)}
              </div>
              <h4 className="font-bold text-base text-reho-navy-900">{current.name}</h4>
              <p className="text-xs text-slate-500">{current.role}</p>
              <span className="text-[11px] font-medium text-reho-cobalt-600 bg-reho-cobalt-50 px-2 py-0.5 rounded mt-1.5">
                {current.location}
              </span>

              {/* Star Rating */}
              <div className="flex items-center space-x-1 mt-3 text-amber-400 text-sm">
                {[...Array(current.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <span className="text-[10px] text-slate-400 mt-1">{current.date}</span>
            </div>

            {/* Review Text */}
            <div className="flex-1 space-y-4">
              <div className="inline-block text-[11px] font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-md border border-amber-200/60">
                Course: {current.courseTaken}
              </div>
              <p className="text-slate-700 text-base sm:text-lg italic leading-relaxed">
                "{current.comment}"
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
            <div className="flex space-x-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentIndex === i
                      ? 'w-8 bg-reho-cobalt-600'
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex space-x-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                aria-label="Previous review"
              >
                <FaChevronLeft className="text-sm" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                aria-label="Next review"
              >
                <FaChevronRight className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
