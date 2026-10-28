import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

export const TrustCardsStrip: React.FC = () => {
  const cards = [
    {
      icon: "/images/oop.png",
      title: 'DVLA Accredited Instructors',
      description:
        'Certified, patient instructors dedicated to safety, defensive driving, and first-time pass.',
    },
    {
      icon: "/images/quality.png",
      title: 'Quality and Affordable',
      description:
        'Quality driving training that costs less. ',
    },
    {
      icon: "/images/flexible.jpg",
      title: 'Flexible Learning Options',
      description:
        'Live Zoom or classroom theory, with weekend or weekday in-car practical sessions.',
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="aspect-square flex flex-col items-center justify-center text-center p-8 bg-white border border-gray-200 rounded-2xl hover:border-blue-700 hover:shadow-md transition-all duration-300 group"
            >
              {/* Centered Circular Icon */}
              <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-200 text-blue-700 flex items-center justify-center mb-5 group-hover:border-blue-700 group-hover:scale-110 transition-all duration-300">
                <img src={Icon} className="w-full h-full" />
              </div>

              {/* Centered Content */}
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">
                {card.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed max-w-[260px]">
                {card.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default TrustCardsStrip;
