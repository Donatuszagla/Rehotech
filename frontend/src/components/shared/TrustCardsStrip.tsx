import React from 'react';
import { Award, Car, Clock } from 'lucide-react';

export const TrustCardsStrip: React.FC = () => {
  const cards = [
    {
      icon: Award,
      title: 'DVLA Accredited Instructors',
      description:
        'Experienced and patient certified instructors dedicated to teaching you defensive driving and road safety.',
    },
    {
      icon: Car,
      title: 'Modern Training Fleet',
      description:
        'Modern, certified training vehicles with instructor safety controls. Choose between Manual or Automatic transmission.',
    },
    {
      icon: Clock,
      title: 'Flexible Learning Hours',
      description:
        'Theory ( Zoom / In person ) classes with flexible weekday or weekend in-car practical sessions.',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm pro-card-hover hover:border-blue-400/80 cursor-default group"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-105 transition-all duration-300 shadow-sm">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors duration-200">{card.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{card.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
