import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_DIVISIONS } from '../../graphql/queries';
import { DIVISIONS_DATA, Division } from '../../graphql/mockData';
import {
  FaGraduationCap,
  FaBuilding,
  FaHardHat,
  FaTruck,
  FaChartLine,
  FaCheckCircle,
  FaArrowRight,
} from 'react-icons/fa';
import { ShieldCheck } from 'lucide-react';

export const Businesses: React.FC = () => {
  const { data } = useQuery(GET_DIVISIONS);
  const divisions: Division[] = data?.divisions || DIVISIONS_DATA;

  const iconMap: Record<string, any> = {
    Car: FaGraduationCap,
    HardHat: FaHardHat,
    Building: FaBuilding,
    Pickaxe: FaTruck,
    Briefcase: FaChartLine,
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-reho-cobalt-600 bg-reho-cobalt-50 px-3 py-1 rounded-full border border-reho-cobalt-200 inline-block mb-3">
            Plug-and-Play Architecture
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-reho-navy-900 tracking-tight">
            Our Business Verticals
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Engineered to scale. Rehotech unites high-performing divisions under one shared design language, corporate standard, and executive governance.
          </p>
        </div>

        <div className="space-y-12 mb-16">
          {divisions.map((div, idx) => {
            const Icon = iconMap[div.iconName] || FaCheckCircle;
            const isActive = div.status === 'active';

            return (
              <div
                key={div.id}
                id={div.slug}
                className={`bg-white rounded-card shadow-ambient border p-8 sm:p-10 transition-all ${
                  isActive
                    ? 'border-reho-cobalt-300 ring-2 ring-reho-cobalt-500/10'
                    : 'border-slate-200'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-xl bg-reho-cobalt-50 text-reho-cobalt-600 flex items-center justify-center text-xl">
                        <Icon />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-slate-400 font-mono">
                            Division 0{idx + 1}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              isActive
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {isActive ? 'Active Launch' : 'Strategic Pipeline'}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-reho-navy-900">
                          {div.name}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs text-reho-cobalt-600 font-semibold italic">
                      "{div.tagline}"
                    </p>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {div.fullDescription}
                    </p>

                    <div className="pt-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                        Key Capabilities & Deliverables:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {div.features.map((f, i) => (
                          <div
                            key={i}
                            className="flex items-center space-x-2 text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100"
                          >
                            <FaCheckCircle className="text-emerald-500 text-[11px] shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col justify-center items-center text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                    {isActive ? (
                      <>
                        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl shadow-sm">
                          <FaCheckCircle />
                        </div>
                        <h4 className="font-bold text-sm text-slate-900">
                          Division 1 Active
                        </h4>
                        <p className="text-xs text-slate-500">
                          Enrolment open for private and commercial driver training courses.
                        </p>
                        <Link
                          to="/driving-school"
                          className="w-full py-3 px-4 rounded-btn font-bold text-xs uppercase tracking-wider bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white shadow-sm transition-colors flex items-center justify-center"
                        >
                          Visit Driving School Division <FaArrowRight className="ml-2 text-xs" />
                        </Link>
                      </>
                    ) : (
                      <>
                        <div className="w-14 h-14 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-2xl">
                          <ShieldCheck />
                        </div>
                        <h4 className="font-bold text-sm text-slate-900">
                          Pre-Launch Phase
                        </h4>
                        <p className="text-xs text-slate-500">
                          Structured to scale as part of Rehotech's 6-phase growth plan.
                        </p>
                        <Link
                          to="/contact?division="
                          className="w-full py-2.5 px-4 rounded-btn font-semibold text-xs text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 transition-colors"
                        >
                          Send Corporate Enquiry
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
