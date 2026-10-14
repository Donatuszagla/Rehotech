import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_PACKAGES } from '../../graphql/queries';
import { PACKAGES_DATA } from '../../graphql/mockData';
import { PackageTable } from '../../components/division/PackageTable';
import { FaMoneyCheckAlt, FaShieldAlt, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

export const PackagesPage: React.FC = () => {
  const { data } = useQuery(GET_PACKAGES);
  const packages = data?.packages || PACKAGES_DATA;

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Page Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 inline-block mb-3">
            Accredited Tuition & Fees
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-reho-navy-900 tracking-tight">
            Transparent Package Pricing
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            No surprise surcharges or hidden fuel costs. Choose an all-inclusive tier that matches your learning goals.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mb-16">
          <PackageTable packages={packages} />
        </div>

        {/* Payment Methods and Installment Policy */}
        <div className="bg-white rounded-card shadow-ambient border border-slate-200 p-8 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-reho-cobalt-600">
                Payment Flexibility
              </span>
              <h3 className="text-2xl font-bold text-reho-navy-900">
                Ghana Mobile Money & Flexible Installments
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To make driver education accessible to students and busy professionals, Rehotech accepts instant Mobile Money deposits with flexible instalment milestones:
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-reho-cobalt-600"></span>
                  <span><strong>50% Initial Deposit</strong> upon registration & commencement of Zoom theory.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-reho-cobalt-600"></span>
                  <span><strong>50% Balance</strong> prior to commencement of practical road assessment.</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Accepted Channels
              </h4>
              <div className="grid grid-cols-3 gap-3 text-center text-xs font-bold">
                <div className="bg-amber-100/60 text-amber-900 p-3 rounded-lg border border-amber-200">
                  MTN MoMo
                </div>
                <div className="bg-red-100/60 text-red-900 p-3 rounded-lg border border-red-200">
                  Telecel Cash
                </div>
                <div className="bg-blue-100/60 text-blue-900 p-3 rounded-lg border border-blue-200">
                  AT Money
                </div>
              </div>

              <div className="pt-2 text-xs text-slate-600 flex items-center justify-between">
                <span>Direct Merchant Line:</span>
                <strong className="text-slate-900 font-mono text-sm">024 374 4631</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
