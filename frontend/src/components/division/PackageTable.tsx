import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PackageTier } from '../../graphql/mockData';
import { FaArrowRight } from 'react-icons/fa';

export const PackageTable: React.FC<{ packages: PackageTier[] }> = ({ packages }) => {
  const [activeTab, setActiveTab] = useState<'standard' | 'student' | 'license-only'>('standard');

  const filteredPackages = packages.filter((pkg) => {
    if (activeTab === 'license-only') {
      return pkg.id.includes('license') || pkg.name.toLowerCase().includes('license only');
    }
    if (activeTab === 'student') {
      return pkg.id.includes('beginner') || pkg.id.includes('polish');
    }
    return true;
  });

  return (
    <div>
      {/* ── Stevens-Inspired Tab Switcher ── */}
      <div className="flex justify-center mb-10">
        <div className="inline-flex p-1 bg-white border border-gray-200 rounded-xl shadow-sm gap-1">
          {[
            { id: 'standard', label: 'Standard Packages' },
            { id: 'student', label: 'Students / NSS Discount' },
            { id: 'license-only', label: "Driver's License Track" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-gray-600 hover:text-blue-700 hover:bg-gray-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Square Center-Aligned Pricing Cards Grid ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPackages.map((pkg, idx) => {
            const isFeatured = pkg.isFeatured;
            // Calculate a 10% student discount for the student tab
            const displayPrice =
              activeTab === 'student' ? Math.round(pkg.price * 0.9) : pkg.price;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className={`flex flex-col items-center justify-between text-center p-6 bg-white border rounded-2xl transition-all duration-300 group ${
                  isFeatured
                    ? 'border-blue-700 ring-2 ring-blue-700/10 shadow-md'
                    : 'border-gray-200 hover:border-blue-700 hover:shadow-sm'
                }`}
              >
                <div className="w-full flex flex-col items-center">
                  {/* Badge */}
                  {pkg.badge ? (
                    <span className="inline-block text-[10px] font-semibold text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-full mb-3">
                      {pkg.badge}
                    </span>
                  ) : activeTab === 'student' ? (
                    <span className="inline-block text-[10px] font-semibold text-green-700 border border-green-200 px-2.5 py-0.5 rounded-full mb-3">
                      Student Special Rate
                    </span>
                  ) : (
                    <span className="inline-block text-[10px] font-semibold text-gray-400 border border-gray-100 px-2.5 py-0.5 rounded-full mb-3">
                      Accredited
                    </span>
                  )}

                  <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors mb-1.5">
                    {pkg.name}
                  </h3>

                  <p className="text-sm text-gray-600 max-w-[240px] mx-auto mb-4 leading-relaxed line-clamp-2">
                    {pkg.description}
                  </p>

                  {/* Centered Price */}
                  <div className="my-2 pb-3 border-b border-gray-100 w-full">
                    <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                      GH₵ {displayPrice.toLocaleString()}
                    </div>
                    {activeTab === 'student' && (
                      <span className="text-xs text-gray-400 line-through block">
                        GH₵ {pkg.price.toLocaleString()}
                      </span>
                    )}
                    <span className="text-xs text-gray-500 mt-1 block">{pkg.period}</span>
                  </div>

                  {/* Centered Inclusions */}
                  <div className="space-y-2 my-4 text-xs sm:text-sm text-gray-600 max-w-[240px] text-left">
                    {pkg.inclusions.slice(0, 3).map((inc, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                        <span className="line-clamp-1">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="w-full pt-3 border-t border-gray-100 flex flex-col items-center">
                  <span className="text-xs text-gray-500 mb-3">
                    Best for: {pkg.recommendedFor.slice(0, 32)}...
                  </span>

                  <Link
                    to={`/driving-school/register?package=${pkg.id}`}
                    className={`w-full max-w-[200px] py-2.5 px-4 rounded text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition ${
                      isFeatured
                        ? 'bg-blue-700 hover:bg-blue-800 text-white shadow-sm'
                        : 'border border-gray-300 text-gray-700 hover:border-blue-700 hover:text-blue-700'
                    }`}
                  >
                    <span>Choose Plan</span>
                    <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default PackageTable;
