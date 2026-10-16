import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_FAQS } from '../../graphql/queries';
import { FAQ_DATA, FAQItem } from '../../graphql/mockData';
import { FaChevronDown } from 'react-icons/fa';

export const FAQAccordion: React.FC<{ limit?: number; items?: FAQItem[] }> = ({ limit, items: customItems }) => {
  const { data } = useQuery(GET_FAQS);
  const source = customItems || data?.faqs || FAQ_DATA;
  const items: FAQItem[] = source.slice(0, limit || source.length);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ [items[0]?.id || 'faq-gen-1']: true });

  const toggle = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {items.map((item) => {
        const isOpen = !!openIds[item.id];
        return (
          <div
            key={item.id}
            className="border border-gray-200 rounded-lg overflow-hidden bg-white pro-subtle-lift hover:border-blue-400/80 transition-all duration-200 shadow-sm group"
          >
            <button
              onClick={() => toggle(item.id)}
              className="w-full px-5 py-4 text-left flex items-center justify-between hover:bg-gray-50/80 transition"
            >
              <span className="font-semibold text-sm sm:text-base text-gray-900 group-hover:text-blue-700 transition-colors duration-200 pr-4">
                {item.question}
              </span>
              <FaChevronDown
                className={`text-xs text-gray-400 shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180 text-blue-700' : 'group-hover:text-blue-600'
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-gray-50/50">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
