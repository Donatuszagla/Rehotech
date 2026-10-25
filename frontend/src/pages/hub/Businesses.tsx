import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@apollo/client';
import { GET_DIVISIONS } from '../../graphql/queries';
import { DIVISIONS_DATA, Division } from '../../graphql/mockData';
import { FaArrowRight, FaCheck } from 'react-icons/fa';

const divisionImages: Record<string, string> = {
  'driving-school': '/images/ghana-driver-training.jpg',
  'accident-claims': '/images/auto-klinick.jpg',
  'insurance-assessor': '/images/tyre-maintenance.jpg',
  'car-rental-towing': '/images/rental-towing.jpg',
  'mining-support': '/images/mining-support.jpg',
  'building-construction': '/images/construction.jpg',
};

export const Businesses: React.FC = () => {
  const { data } = useQuery(GET_DIVISIONS);
  const divisions: Division[] = data?.divisions || DIVISIONS_DATA;

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
            Rehotech Operations
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mt-1">
            Our Business Divisions
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            Integrated mobility, automotive, and industrial solutions across Ghana since 2016.
          </p>
        </div>

        {/* Square Center-Aligned Division Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14 justify-center">
          {divisions.map((div, idx) => {
            const isDrivingSchool = div.slug === 'driving-school';
            const image = divisionImages[div.slug] || '/images/ghana-fleet-facility.jpg';

            return (
              <motion.div
                key={div.id}
                id={div.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="aspect-square flex flex-col items-center justify-between text-center p-6 bg-white border border-gray-200 rounded-2xl hover:border-blue-700 hover:shadow-md transition-all duration-300 group"
              >
                {/* Centered Image (Square/Circular Frame) */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-gray-200 mx-auto shrink-0 group-hover:scale-105 transition-transform duration-500">
                  <img
                    src={image}
                    alt={div.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Centered Content */}
                <div className="w-full my-2">
                  <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-wider block mb-1">
                    Division 0{idx + 1}
                  </span>

                  <h3 className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-1 mb-1">
                    {div.name}
                  </h3>

                  <p className="text-xs text-gray-500 leading-relaxed max-w-[240px] mx-auto line-clamp-2">
                    {div.fullDescription}
                  </p>
                </div>

                {/* Centered Action Link */}
                <div className="w-full pt-2 border-t border-gray-100 flex items-center justify-center">
                  {isDrivingSchool ? (
                    <Link
                      to="/driving-school"
                      className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2 rounded transition shadow-sm"
                    >
                      <span>Visit Driving School</span>
                      <FaArrowRight className="text-[9px]" />
                    </Link>
                  ) : (
                    <Link
                      to={`/contact?service=${div.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs text-blue-700 font-semibold hover:underline"
                    >
                      <span>Inquire About Service</span>
                      <FaArrowRight className="text-[9px]" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Sign-Off Card */}
        <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 text-center bg-white max-w-3xl mx-auto">
          <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider block mb-1">
            Rehotech Ghana Limited
          </span>
          <h3 className="text-lg font-bold text-gray-900 mb-1.5">
            One Partner. Multiple Solutions. A Lifetime of Support.
          </h3>
          <p className="text-xs text-gray-500 max-w-xl mx-auto mb-4">
            Need custom corporate fleet packages or emergency roadside assistance? Get in touch with our operations desk.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-5 py-2.5 rounded transition shadow-sm"
          >
            Contact Our Team
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Businesses;
