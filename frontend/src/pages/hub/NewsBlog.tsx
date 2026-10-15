import React from 'react';
import { FaCalendarAlt, FaArrowRight } from 'react-icons/fa';

export const NewsBlog: React.FC = () => {
  const articles = [
    {
      id: 'news-1',
      title: 'DVLA Driver Licensing Regulations: What Every Ghanaian Applicant Must Know in 2026',
      category: 'Road Safety & Licensing',
      date: '10th October 2026',
      summary:
        'A comprehensive review of statutory computerized theory exam requirements, eye testing standards, and biometric license processing steps.',
      readTime: '4 min read',
    },
    {
      id: 'news-2',
      title: 'Why Hybrid Driving Education (Live Zoom + Practical Wheel) Produces Safer Drivers',
      category: 'Education & Innovation',
      date: '28th September 2026',
      summary:
        'Eliminating classroom congestion by delivering rigorous theory over Zoom allows learners to absorb Ghana Highway Code regulations without rush.',
      readTime: '5 min read',
    },
    {
      id: 'news-3',
      title: 'Defensive Driving Techniques for Accra Roundabouts and High-Density Traffic',
      category: 'Defensive Driving',
      date: '15th September 2026',
      summary:
        'Practical guidance for navigating multi-lane roundabouts, mirror positioning, and managing blind spots during heavy rush hour commutes.',
      readTime: '6 min read',
    },
  ];

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            Articles & Updates
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3 mb-2">
            News & Road Safety Guides
          </h1>
          <p className="text-gray-600 text-sm">
            Helpful tips, DVLA regulatory updates, and defensive driving guidance from our training team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {articles.map((art) => (
            <article
              key={art.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-700 transition flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-blue-700 block mb-2">
                  {art.category}
                </span>

                <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  {art.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <FaCalendarAlt />
                  {art.date}
                </span>
                <span className="font-semibold text-blue-700">{art.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
