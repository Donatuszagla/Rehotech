import React from 'react';
import { Link } from 'react-router-dom';
import { PackageTier } from '../../graphql/mockData';
import { FaCheck, FaTimes, FaShieldAlt, FaArrowRight } from 'react-icons/fa';

export const PackageTable: React.FC<{ packages: PackageTier[] }> = ({ packages }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {packages.map((pkg) => {
        const isFeatured = pkg.isFeatured;
        return (
          <div
            key={pkg.id}
            className={`rounded-card relative flex flex-col justify-between transition-all duration-300 ${
              isFeatured
                ? 'bg-reho-navy-950 text-white border-2 border-reho-cobalt-500 shadow-ambient-lg -translate-y-2 ring-4 ring-reho-cobalt-500/20'
                : 'bg-white text-slate-800 border border-slate-200 shadow-ambient hover:border-slate-300'
            }`}
          >
            {/* Top Badge */}
            {pkg.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-reho-gold-500 text-reho-navy-950 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                  {pkg.badge}
                </span>
              </div>
            )}

            <div className="p-6">
              <h3 className="text-lg font-bold mb-1">{pkg.name}</h3>
              <p
                className={`text-xs min-h-[36px] ${
                  isFeatured ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {pkg.description}
              </p>

              {/* Price Block */}
              <div className="my-6 pb-6 border-b border-slate-200/40">
                <div className="flex items-baseline space-x-1">
                  <span className="text-xs font-bold text-reho-gold-400">GH₵</span>
                  <span className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
                    {pkg.price.toLocaleString()}
                  </span>
                </div>
                <span
                  className={`text-[11px] block mt-1 font-medium ${
                    isFeatured ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {pkg.period}
                </span>
              </div>

              {/* Inclusions */}
              <div className="space-y-3">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider block ${
                    isFeatured ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  What is included:
                </span>
                <ul className="space-y-2.5 text-xs">
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <FaCheck className="text-emerald-400 mt-0.5 shrink-0 text-xs" />
                      <span className={isFeatured ? 'text-slate-200' : 'text-slate-700'}>
                        {inc}
                      </span>
                    </li>
                  ))}
                  {pkg.exclusions?.map((exc, i) => (
                    <li key={i} className="flex items-start space-x-2 opacity-50">
                      <FaTimes className="text-red-400 mt-0.5 shrink-0 text-xs" />
                      <span className={isFeatured ? 'text-slate-400' : 'text-slate-400'}>
                        {exc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="p-6 pt-0">
              <div
                className={`text-[11px] font-semibold py-2 px-3 rounded-lg mb-4 text-center ${
                  isFeatured
                    ? 'bg-reho-navy-900 text-slate-300'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Best for: {pkg.recommendedFor}
              </div>

              <Link
                to={`/driving-school/register?package=${pkg.id}`}
                className={`w-full py-3 px-4 rounded-btn font-bold text-xs uppercase tracking-wider flex items-center justify-center transition-all shadow-sm ${
                  isFeatured
                    ? 'bg-reho-gold-500 hover:bg-reho-gold-400 text-reho-navy-950 shadow-glow-gold'
                    : 'bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white'
                }`}
              >
                Select Package <FaArrowRight className="ml-2 text-xs" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};
