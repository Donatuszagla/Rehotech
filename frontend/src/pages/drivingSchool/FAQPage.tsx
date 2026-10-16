import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_FAQS } from '../../graphql/queries';
import { FAQ_DATA, FAQItem } from '../../graphql/mockData';
import { FAQAccordion } from '../../components/shared/FAQAccordion';
import { FAQItemSkeleton } from '../../components/shared/SkeletonLoaders';
import { ScrollReveal } from '../../components/shared/ScrollReveal';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

export const FAQPage: React.FC = () => {
  const { data, loading } = useQuery(GET_FAQS);
  const faqs: FAQItem[] = data?.faqs || FAQ_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(faqs.map((f) => f.category)))];
  const filteredFaqs = selectedCategory === 'All' ? faqs : faqs.filter((f) => f.category === selectedCategory);

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            Help Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3 mb-2">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 text-sm">
            Find complete answers to all your questions regarding digital portal access, lesson booking, licensing requirements, and tuition payments.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQs / Skeleton wireframes */}
        <div className="mb-14">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <FAQItemSkeleton key={i} />
              ))}
            </div>
          ) : (
            <ScrollReveal direction="up">
              <FAQAccordion items={filteredFaqs} />
            </ScrollReveal>
          )}
        </div>

        {/* Contact Strip */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center max-w-xl mx-auto shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Still Have Questions?
          </h3>
          <p className="text-xs text-gray-600 mb-6">
            Speak directly with our friendly admissions desk in Accra, Kumasi, Takoradi / Cape Coast, or Nkawkaw.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://wa.me/233243744631"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold text-xs px-5 py-2.5 rounded transition inline-flex items-center justify-center gap-1.5"
            >
              <FaWhatsapp className="text-sm" /> Chat on WhatsApp
            </a>
            <a
              href="tel:0243744631"
              className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold text-xs px-5 py-2.5 rounded transition inline-flex items-center justify-center gap-1.5"
            >
              <FaPhoneAlt className="text-xs text-blue-700" /> Call: 024 374 4631
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
