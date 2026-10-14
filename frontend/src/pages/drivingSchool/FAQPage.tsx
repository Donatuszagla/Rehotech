import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_FAQS } from '../../graphql/queries';
import { FAQ_DATA, FAQItem } from '../../graphql/mockData';
import { FAQAccordion } from '../../components/shared/FAQAccordion';
import { FaQuestionCircle, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

export const FAQPage: React.FC = () => {
  const { data } = useQuery(GET_FAQS);
  const faqs: FAQItem[] = data?.faqs || FAQ_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Licensing', 'Lessons', 'Enrolment', 'Payment'];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block mb-3">
            Knowledge Base & Answers
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-reho-navy-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Clear, honest answers regarding DVLA accreditation, testing procedures, class schedules, and fees.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-reho-cobalt-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQs */}
        <div className="mb-16">
          <FAQAccordion />
        </div>

        {/* Still Have Questions Box */}
        <div className="bg-white rounded-card shadow-ambient border border-slate-200 p-8 text-center max-w-2xl mx-auto space-y-4">
          <div className="w-12 h-12 bg-reho-cobalt-50 text-reho-cobalt-600 rounded-full flex items-center justify-center mx-auto text-xl">
            <FaQuestionCircle />
          </div>
          <h3 className="text-xl font-bold text-reho-navy-900">
            Have a Specific Question We Didn't Cover?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Our admissions counselors and driver education officers are on standby to answer your questions via WhatsApp or telephone.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="https://wa.me/233243744631"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-btn bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center transition-colors"
            >
              <FaWhatsapp className="mr-2 text-sm" /> Chat on WhatsApp
            </a>
            <a
              href="tel:0243744631"
              className="px-5 py-2.5 rounded-btn bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center transition-colors"
            >
              <FaPhoneAlt className="mr-2 text-xs" /> Call 024 374 4631
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
