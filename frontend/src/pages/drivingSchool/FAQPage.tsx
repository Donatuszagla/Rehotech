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
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
            Help Center
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mt-1">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 text-base sm:text-lg mt-2 leading-relaxed">
            Direct answers on license requirements, lesson scheduling, tuition fees, and DVLA testing.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded text-xs sm:text-sm font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQs */}
        <div className="mb-12">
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
        <div className="border border-gray-200 rounded-lg p-6 text-center max-w-xl mx-auto bg-white">
          <h3 className="text-base font-bold text-gray-900 mb-1">
            Still Have Questions?
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            Speak directly with admissions in Accra, Kumasi, Takoradi, or Nkawkaw.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://wa.me/233243744631"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto border border-gray-300 text-gray-700 hover:border-green-600 hover:text-green-700 font-semibold text-xs px-4 py-2 rounded transition inline-flex items-center justify-center gap-1.5"
            >
              <FaWhatsapp className="text-green-600 text-sm" /> Chat on WhatsApp
            </a>
            <a
              href="tel:0243744631"
              className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-4 py-2 rounded transition inline-flex items-center justify-center gap-1.5"
            >
              <FaPhoneAlt className="text-[10px]" /> Call: 024 374 4631
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
