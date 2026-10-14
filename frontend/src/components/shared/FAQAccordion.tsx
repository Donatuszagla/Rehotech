import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_FAQS } from '../../graphql/queries';
import { FAQ_DATA, FAQItem } from '../../graphql/mockData';
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa';

export const FAQAccordion: React.FC<{ limit?: number }> = ({ limit }) => {
  const { data } = useQuery(GET_FAQS);
  const items: FAQItem[] = (data?.faqs || FAQ_DATA).slice(0, limit || FAQ_DATA.length);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ 'faq-1': true });

  const toggle = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="space-y-3.5 max-w-3xl mx-auto">
      {items.map((item) => {
        const isOpen = !!openIds[item.id];
        return (
          <div
            key={item.id}
            className="bg-white rounded-card border border-slate-200 overflow-hidden transition-all duration-200 shadow-sm"
          >
            <button
              onClick={() => toggle(item.id)}
              className="w-full px-5 py-4 text-left flex items-center justify-between hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center space-x-3 pr-4">
                <FaQuestionCircle className="text-reho-cobalt-600 shrink-0 text-base" />
                <span className="font-bold text-sm sm:text-base text-slate-800">
                  {item.question}
                </span>
              </div>
              <FaChevronDown
                className={`text-xs text-slate-400 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-reho-cobalt-600' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
