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
      title: 'Dual-Control Training Vehicles',
      description:
        'Modern, air-conditioned cars with dual safety pedals. Choose between Manual or Automatic transmission.',
    },
    {
      icon: Clock,
      title: 'Flexible Learning Hours',
      description:
        'Live interactive Zoom theory classes in the evening, with weekday or weekend in-car practical sessions.',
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
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:border-blue-700 transition"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{card.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{card.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
