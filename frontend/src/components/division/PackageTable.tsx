import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PackageTier } from '../../graphql/mockData';
import { FaArrowRight } from 'react-icons/fa';

export const PackageTable: React.FC<{ packages: PackageTier[] }> = ({ packages }) => {
  const [activeTab, setActiveTab] = useState<'standard' | 'student' | 'license-only'>('standard');

  const filteredPackages = packages.filter((pkg) => {
    if (activeTab === 'license-only') {
      return pkg.name.toLowerCase().includes('with standard license') ||
             pkg.name.toLowerCase().includes('with premium license') ||
             pkg.id.includes('license-only');
    }
    return true;
  });

  return (
    <div className="w-full">
      {/* ── Standard / Student / License-Only Tab Switcher ── */}
      <div className="flex justify-center mb-8">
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

      {/* ── Tabular Package Display ── */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-700 text-xs sm:text-sm font-semibold uppercase tracking-wider">
                <th scope="col" className="py-3.5 px-6">
                  Packages
                </th>
                <th scope="col" className="py-3.5 px-6">
                  Duration
                </th>
                <th scope="col" className="py-3.5 px-6">
                  Fees
                </th>
                <th scope="col" className="py-3.5 px-6 text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm text-gray-800">
              {filteredPackages.map((pkg) => {
                const displayPrice =
                  activeTab === 'student' ? Math.round(pkg.price * 0.9) : pkg.price;

                return (
                  <tr key={pkg.id} className="hover:bg-gray-50 transition-colors">
                    {/* Packages Column */}
                    <td className="py-4 px-6 font-medium text-gray-900">
                      {pkg.name}
                    </td>

                    {/* Duration Column */}
                    <td className="py-4 px-6 text-gray-600">
                      {pkg.period}
                    </td>

                    {/* Fees Column */}
                    <td className="py-4 px-6 font-semibold text-gray-900">
                      <span>GHC {displayPrice.toLocaleString()}</span>
                      {activeTab === 'student' && (
                        <span className="text-xs text-gray-400 line-through ml-2">
                          GHC {pkg.price.toLocaleString()}
                        </span>
                      )}
                    </td>

                    {/* Action Column */}
                    <td className="py-4 px-6 text-right">
                      <Link
                        to={`/driving-school/register?package=${pkg.id}`}
                        className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded transition shadow-sm"
                      >
                        <span>Select</span>
                        <FaArrowRight className="text-[10px]" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PackageTable;
