import React from 'react';
import { Link } from 'react-router-dom';
import { PackageTier } from '../../graphql/mockData';
import { FaCheck, FaTimes, FaArrowRight } from 'react-icons/fa';

export const PackageTable: React.FC<{ packages: PackageTier[] }> = ({ packages }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {packages.map((pkg) => {
        const isFeatured = pkg.isFeatured;
        return (
          <div
            key={pkg.id}
            className={`rounded-lg border p-6 flex flex-col justify-between transition-all duration-300 pro-card-hover group ${
              isFeatured
                ? 'border-blue-700 ring-2 ring-blue-700/20 bg-white shadow-sm'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div>
              {pkg.badge && (
                <span className="inline-block bg-blue-100 text-blue-800 text-[11px] font-bold px-2.5 py-0.5 rounded mb-3">
                  {pkg.badge}
                </span>
              )}

              <h3 className="text-lg font-bold text-gray-900 mb-1">{pkg.name}</h3>
              <p className="text-xs text-gray-500 mb-4">{pkg.description}</p>

              <div className="my-4 pb-4 border-b border-gray-100">
                <div className="text-3xl font-extrabold text-gray-900">
                  GH₵ {pkg.price.toLocaleString()}
                </div>
                <span className="text-xs text-gray-500 mt-0.5 block">{pkg.period}</span>
              </div>

              <div className="space-y-3 mb-6">
                <span className="text-xs font-semibold text-gray-700 block uppercase tracking-wider">
                  Package includes:
                </span>
                <ul className="space-y-2 text-xs text-gray-600">
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <FaCheck className="text-blue-700 mt-0.5 shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                  {pkg.exclusions?.map((exc, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-400">
                      <FaTimes className="text-gray-300 mt-0.5 shrink-0" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="text-xs text-gray-500 bg-gray-50 p-2.5 rounded mb-4 text-center font-medium">
                Best for: {pkg.recommendedFor}
              </div>

              <Link
                to={`/driving-school/register?package=${pkg.id}`}
                className={`w-full py-2.5 px-4 rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition ${
                  isFeatured
                    ? 'bg-blue-700 hover:bg-blue-800 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                }`}
              >
                Select Package <FaArrowRight className="text-[10px]" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};
