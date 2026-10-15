import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_PACKAGES } from '../../graphql/queries';
import { PACKAGES_DATA } from '../../graphql/mockData';
import { PackageTable } from '../../components/division/PackageTable';

export const PackagesPage: React.FC = () => {
  const { data } = useQuery(GET_PACKAGES);
  const packages = data?.packages || PACKAGES_DATA;

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Banner */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            Tuition & Packages
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3 mb-2">
            Pricing & Packages
          </h1>
          <p className="text-gray-600 text-sm">
            All prices include Zoom theory classes, in-car practical hours, eye test, and learning materials. No surprise charges.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mb-14">
          <PackageTable packages={packages} />
        </div>

        {/* Payment Policy */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 max-w-3xl mx-auto">
          <h3 className="text-lg font-bold text-gray-900 mb-3">
            Payment Methods & Flexible Installment Plan
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">
            We accept instant Ghana Mobile Money (MTN MoMo, Telecel Cash, AT Money) and direct bank deposits. You may pay in full or in two simple installments:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-xs text-gray-700">
            <div className="p-4 bg-gray-50 rounded border border-gray-100">
              <span className="font-bold text-blue-700 block mb-1">1. First Installment (50%)</span>
              Payable upon registration before the start of Zoom theory lectures.
            </div>
            <div className="p-4 bg-gray-50 rounded border border-gray-100">
              <span className="font-bold text-blue-700 block mb-1">2. Second Installment (50%)</span>
              Payable before practical on-wheel driving assessment and mock test.
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2">
            <span>Official Rehotech Merchant Line: <strong className="text-gray-900">024 374 4631</strong></span>
            <span>Accra & Kumasi Campuses</span>
          </div>
        </div>
      </div>
    </div>
  );
};
