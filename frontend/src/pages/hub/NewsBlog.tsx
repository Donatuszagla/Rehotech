import React from 'react';
import { FaCalendarAlt } from 'react-icons/fa';

export const NewsBlog: React.FC = () => {
  const articles = [
    {
      id: 'news-1',
      title: 'DVLA Licensing Regulations: What Every Ghanaian Applicant Must Know',
      category: 'Licensing & DVLA',
      date: '10th October 2026',
      summary:
        'A concise breakdown of statutory computerized theory exam requirements, medical clearance standards, and biometric license processing steps in Ghana.',
      readTime: '3 min read',
    },
    {
      id: 'news-2',
      title: 'Why Hybrid Driver Training (Live Zoom + Practical Wheel) Succeeds',
      category: 'Driver Education',
      date: '28th September 2026',
      summary:
        'Flexible theory lectures over Zoom allow students to thoroughly absorb Ghana Highway Code rules before getting behind the wheel.',
      readTime: '4 min read',
    },
    {
      id: 'news-3',
      title: 'Defensive Driving Techniques for Accra Roundabouts & High-Density Traffic',
      category: 'Defensive Driving',
      date: '15th September 2026',
      summary:
        'Practical mirror checks, distance spacing, and lane management techniques for navigating rush-hour commutes safely in Ghana.',
      readTime: '3 min read',
    },
  ];

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
            Articles &amp; Guidance
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mt-1">
            Road Safety &amp; Licensing News
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            Practical driving advice, DVLA regulatory updates, and road safety tips from our certified team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {articles.map((art) => (
            <article
              key={art.id}
              className="bg-white border border-gray-200 rounded-lg p-5 hover:border-blue-700 transition flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-semibold text-blue-700 block mb-2 uppercase tracking-wider">
                  {art.category}
                </span>

                <h3 className="text-base font-bold text-gray-900 mb-2 leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                  {art.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
                <span className="flex items-center gap-1.5">
                  <FaCalendarAlt />
                  {art.date}
                </span>
                <span className="font-semibold text-gray-600">{art.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsBlog;
