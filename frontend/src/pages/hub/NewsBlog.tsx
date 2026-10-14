import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaUser, FaTag, FaArrowRight } from 'react-icons/fa';

export const NewsBlog: React.FC = () => {
  const articles = [
    {
      id: 'news-1',
      title: 'DVLA Driver Licensing Regulations: What Every Ghanaian Applicant Must Know in 2026',
      category: 'Road Safety & Licensing',
      date: '10th October 2026',
      author: 'Rehotech Safety Desk',
      summary:
        'A comprehensive review of statutory computerized theory exam requirements, eye testing standards, and biometric license processing steps.',
      readTime: '4 min read',
    },
    {
      id: 'news-2',
      title: 'Why Hybrid Driving Education (Live Zoom + Practical Wheel) Produces Safer Drivers',
      category: 'Education & Innovation',
      date: '28th September 2026',
      author: 'Stephen Otoo, CEO',
      summary:
        'Eliminating classroom congestion by delivering rigorous theory over Zoom allows learners to absorb Ghana Highway Code regulations without rush.',
      readTime: '5 min read',
    },
    {
      id: 'news-3',
      title: 'Defensive Driving Techniques for Accra Roundabouts and High-Density Traffic',
      category: 'Defensive Driving',
      date: '15th September 2026',
      author: 'Senior Training Instructor',
      summary:
        'Practical guidance for navigating multi-lane roundabouts, mirror positioning, and managing blind spots during heavy rush hour commutes.',
      readTime: '6 min read',
    },
  ];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-reho-cobalt-600 bg-reho-cobalt-50 px-3 py-1 rounded-full border border-reho-cobalt-200 inline-block mb-3">
            Corporate Insights
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-reho-navy-900 tracking-tight">
            News, Safety Guides & Updates
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Stay informed with the latest updates from Rehotech Ghana Limited, national transport regulations, and safe driving protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {articles.map((art) => (
            <article
              key={art.id}
              className="bg-white rounded-card overflow-hidden shadow-ambient border border-slate-200 hover:border-reho-cobalt-300 hover:shadow-ambient-lg transition-all flex flex-col justify-between"
            >
              <div className="p-6">
                <div className="flex items-center space-x-2 text-[10px] font-bold text-reho-cobalt-600 uppercase tracking-wider mb-2">
                  <FaTag className="text-[9px]" />
                  <span>{art.category}</span>
                </div>

                <h3 className="text-lg font-bold text-reho-navy-900 mb-3 leading-snug hover:text-reho-cobalt-600 transition-colors">
                  {art.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {art.summary}
                </p>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center">
                  <FaCalendarAlt className="mr-1.5 text-slate-400" />
                  {art.date}
                </span>
                <span className="font-semibold text-reho-cobalt-600">
                  {art.readTime}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
