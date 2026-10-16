import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_DIVISIONS } from '../../graphql/queries';
import { DIVISIONS_DATA, Division } from '../../graphql/mockData';
import { FaArrowRight, FaCheck } from 'react-icons/fa';

export const Businesses: React.FC = () => {
  const { data } = useQuery(GET_DIVISIONS);
  const divisions: Division[] = data?.divisions || DIVISIONS_DATA;

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            Our Divisions
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3 mb-1">
            One Partner. Multiple Solutions. A Lifetime of Support.
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-blue-700 uppercase tracking-wider mb-3">
            REHOTECH — FROM YOUR FIRST DRIVE TO EVERY TURN IN LIFE
          </p>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto leading-relaxed">
            Established in 2016, RehoTech Ghana Limited is a customer-focused company dedicated to delivering integrated, reliable, and affordable solutions at competitive prices to individuals and businesses. From your first driving lesson to becoming a skilled professional driver, RehoTech supports you every step of the way.
          </p>
        </div>

        <div className="space-y-6 mb-16 max-w-4xl mx-auto">
          {divisions.map((div, idx) => {
            const isDrivingSchool = div.slug === 'driving-school';

            return (
              <div
                key={div.id}
                id={div.slug}
                className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 hover:border-blue-700 transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="text-xs font-semibold text-blue-700 block mb-1">
                      Division 0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900">{div.name}</h3>
                  </div>
                  <span
                    className="inline-block text-xs font-semibold px-2.5 py-1 rounded self-start sm:self-auto bg-green-50 text-green-700"
                  >
                    Active Operations
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {div.fullDescription}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Key Capabilities:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                    {div.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <FaCheck className="text-blue-700 text-[10px] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-500 italic">{div.tagline}</span>
                  {isDrivingSchool ? (
                    <Link
                      to="/driving-school"
                      className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2 rounded transition"
                    >
                      Visit Driving School <FaArrowRight className="text-[10px]" />
                    </Link>
                  ) : (
                    <Link
                      to={`/contact?service=${div.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs text-blue-700 font-semibold hover:underline"
                    >
                      Inquire About Service <FaArrowRight className="text-[10px]" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stakeholder Sign-Off Banner */}
        <div className="max-w-4xl mx-auto bg-blue-900 text-white rounded-lg p-6 text-center shadow-sm space-y-2 mb-12">
          <p className="text-xs uppercase tracking-widest text-blue-200 font-semibold">
            RehoTech: Since 2016, Your Trusted Partner Every Step of the Way
          </p>
          <h3 className="text-base sm:text-lg font-bold">
            REHOTECH GHANA LIMITED — Your Journey, Our Commitment. Your Needs, Our Priority.
          </h3>
          <p className="text-xs text-blue-100 max-w-xl mx-auto pt-1 leading-relaxed">
            At RehoTech, we do more than provide services; we build lasting relationships, create opportunities, and stand by our clients when it matters most.
          </p>
        </div>
      </div>
    </div>
  );
};
