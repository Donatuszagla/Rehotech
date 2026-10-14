import React from 'react';
import { Award, Car, Clock, ShieldCheck } from 'lucide-react';

export const TrustCardsStrip: React.FC = () => {
  const cards = [
    {
      icon: Award,
      title: 'Certified DVLA Instructors',
      description:
        'Every instructor is rigorously accredited by the Driver & Vehicle Licensing Authority, providing patient, defensive guidance.',
      badge: '100% Accredited',
      accent: 'border-reho-cobalt-500/30 text-reho-cobalt-600 bg-reho-cobalt-50',
    },
    {
      icon: Car,
      title: 'Dual-Control Training Fleet',
      description:
        'Modern, air-conditioned vehicles fitted with dual safety controls. Choose comfortably between Manual or Automatic transmission.',
      badge: 'Zero Risk Safety',
      accent: 'border-amber-500/30 text-amber-600 bg-amber-50',
    },
    {
      icon: Clock,
      title: 'Flexible Hybrid Curriculum',
      description:
        'Live interactive Zoom theory classes in the evening, combined with tailored weekend or weekday on-wheel practical slots.',
      badge: 'Zoom + Road',
      accent: 'border-emerald-500/30 text-emerald-600 bg-emerald-50',
    },
  ];

  return (
    <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 -mt-10 sm:-mt-14 mb-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-card p-6 shadow-ambient-lg border border-slate-100 hover:border-reho-cobalt-200 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.accent} shadow-sm group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {card.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold text-reho-navy-900 mb-2 group-hover:text-reho-cobalt-600 transition-colors">
                {card.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {card.description}
              </p>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-[11px] font-semibold text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-reho-cobalt-600" />
                Verified DVLA Ghana Standard
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
