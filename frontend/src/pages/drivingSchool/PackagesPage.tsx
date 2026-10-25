import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@apollo/client';
import { GET_PACKAGES } from '../../graphql/queries';
import { PACKAGES_DATA } from '../../graphql/mockData';
import { PackageTable } from '../../components/division/PackageTable';
import { PackageCardSkeleton } from '../../components/shared/SkeletonLoaders';
import { FaArrowRight } from 'react-icons/fa';

export const PackagesPage: React.FC = () => {
  const { data, loading } = useQuery(GET_PACKAGES);
  const packages = data?.packages || PACKAGES_DATA;

  return (
    <div className="bg-white min-h-screen">
      {/* ── 1. HERO SECTION WITH DIAGONAL TRAPEZIUM DIVISION & FRAMER MOTION ── */}
      <section className="bg-white border-b border-gray-100 py-12 sm:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Transparent Tuition &amp; Fees
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Driver Training Packages
              </h1>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-lg">
                All pricing includes theory classes (Zoom or in-person), in-car practical hours, eye testing, and DVLA facilitation. No hidden fuel surcharges.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <Link
                  to="/driving-school/register"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-5 py-2.5 rounded transition shadow-sm hover:-translate-y-0.5"
                >
                  Register Online
                </Link>
                <Link
                  to="/driving-school/enrollment-guide"
                  className="border border-gray-300 text-gray-700 font-semibold text-xs px-4 py-2.5 rounded hover:border-gray-400 transition hover:-translate-y-0.5"
                >
                  Enrollment Guide
                </Link>
              </div>
            </motion.div>

            {/* Right Media: Diagonal Division Trapezium Shape */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="lg:col-span-6 relative group"
            >
              <div
                className="absolute -inset-1.5 border border-blue-700/20 rounded-2xl hidden lg:block trapezium-right transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[300px] sm:h-[360px] w-full trapezium-right bg-gray-50"
              >
                <img
                  src="/images/ghana-graduate-license.jpg"
                  alt="Certified Driver Licensing Success in Ghana"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge (Stevens-Style 70% Down Payment) */}
              <div className="absolute -bottom-4 -left-4 sm:left-4 bg-white border border-gray-200 rounded-xl p-3 shadow-md animate-float flex items-center gap-2.5 z-10">
                <div className="w-8 h-8 rounded-full border border-blue-200 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                  ★
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">70% Initial Deposit</div>
                  <div className="text-[10px] text-gray-400">Balance spread over course</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* Pricing Cards with Stevens-Style Tab Switcher */}
        <div className="mb-12">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <PackageCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <PackageTable packages={packages} />
          )}

          {/* Corporate & Institutional Callout */}
          <div className="mt-10 border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 bg-white shadow-sm">
            <div>
              <span className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider block mb-1">
                For Organizations &amp; Fleets
              </span>
              <h3 className="text-lg font-bold text-gray-900">
                Corporate &amp; Institutional Fleet Training
              </h3>
              <p className="text-gray-500 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
                Volume discounts up to 20%, customized training schedules per driver, and instant official Proforma Invoices.
              </p>
            </div>
            <Link
              to="/driving-school/register?type=institution"
              className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs rounded transition whitespace-nowrap inline-flex items-center gap-1.5 shrink-0 shadow-sm"
            >
              <span>Enroll Organization</span>
              <FaArrowRight className="text-[9px]" />
            </Link>
          </div>
        </div>

        {/* Payment Policy & Transparency */}
        <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto bg-white">
          <h3 className="text-base font-bold text-gray-900 mb-3 text-center">
            Payment Options &amp; Transparency
          </h3>
          <div className="space-y-2 text-xs text-gray-600 max-w-xl mx-auto">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
              <span>Flexible installment payments available via Ghana Mobile Money (MTN, Telecel, AT) or cash.</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
              <span>Full fee covers study materials, theory lectures, in-car fuel, and practical instructor time.</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
              <span>Official payment receipts issued instantly for personal or company records.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackagesPage;
