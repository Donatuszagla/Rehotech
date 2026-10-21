import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_PACKAGES } from '../../graphql/queries';
import { PACKAGES_DATA } from '../../graphql/mockData';
import { PackageTable } from '../../components/division/PackageTable';
import { PackageCardSkeleton } from '../../components/shared/SkeletonLoaders';
import { ScrollReveal } from '../../components/shared/ScrollReveal';
import { FaArrowRight, FaBuilding } from 'react-icons/fa';

export const PackagesPage: React.FC = () => {
  const { data, loading } = useQuery(GET_PACKAGES);
  const packages = data?.packages || PACKAGES_DATA;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ── Hero Banner with Photo ─────────────────────────────────────── */}
      <section className="relative py-20 bg-gray-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/parallax-fleet.jpg')" }}
        />
        <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-900/60 border border-blue-400/30 px-3.5 py-1 rounded-full inline-block mb-3">
            Accredited Tuition & Packages
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">
            Transparent Driver Training Pricing
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            All prices include Theory ( Zoom / In person ), in-car practical hours, eye test, and learning materials. No surprise charges or hidden fuel fees.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* Pricing Cards */}
        <div className="mb-14">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <PackageCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <ScrollReveal direction="up">
              <PackageTable packages={packages} />
            </ScrollReveal>
          )}

          {/* ── Corporate & Institutional Callout ─────────────────────────── */}
          <div className="mt-10 bg-blue-900 text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-sm border border-blue-800">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 bg-blue-800 px-2.5 py-0.5 rounded border border-blue-700 inline-flex items-center gap-1.5 mb-2">
                <FaBuilding className="text-blue-300" />
                For Companies, NGOs & Government Fleets
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Corporate & Institutional Fleet Training
              </h3>
              <p className="text-blue-100 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
                Need to train multiple personnel across different packages? Take advantage of customized package selection per trainee, tiered volume discounts up to 20%, and instant official Proforma Invoices.
              </p>
            </div>
            <Link
              to="/driving-school/register?type=institution"
              className="px-6 py-3 bg-white hover:bg-blue-50 text-blue-900 font-bold text-xs sm:text-sm rounded-lg transition whitespace-nowrap shadow-sm flex items-center gap-2 shrink-0"
            >
              <span>Enroll Organization</span>
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>

        {/* ── Parallax Break (Step Ahead Style) ─────────────────────────── */}
        <section
          className="parallax-bg relative py-16 text-white my-12 rounded-xl overflow-hidden text-center"
          style={{ backgroundImage: "url('/images/license-success.jpg')" }}
        >
          <div className="absolute inset-0 bg-blue-950/85" />
          <div className="relative z-10 max-w-3xl mx-auto px-6">
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">
              Affordable Quality with Guaranteed Results
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl mx-auto">
              Join hundreds of successful graduates who passed their DVLA driver licensing exams through Rehotech.
            </p>
            <Link
              to="/driving-school/register"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded text-xs transition inline-block shadow-md"
            >
              Select Package & Enroll
            </Link>
          </div>
        </section>

        {/* Payment Policy */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 max-w-3xl mx-auto shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-3">
            Payment Methods & Flexible Installment Plan
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">
            We accept instant Ghana Mobile Money (MTN MoMo, Telecel Cash, AT Money) and direct bank deposits. You may pay in full or in two simple installments:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-xs text-gray-700">
            <div className="p-4 bg-gray-50 rounded border border-gray-100">
              <span className="font-bold text-blue-700 block mb-1">1. First Installment (50%)</span>
              Payable upon registration before the start of theory lectures.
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
