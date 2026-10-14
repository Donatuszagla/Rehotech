import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_DIVISIONS } from '../../graphql/queries';
import { DIVISIONS_DATA, Division } from '../../graphql/mockData';
import {
  FaArrowRight,
  FaShieldAlt,
  FaAward,
  FaHardHat,
  FaBuilding,
  FaTruck,
  FaChartLine,
  FaGraduationCap,
  FaCheckCircle,
  FaPhoneAlt,
  FaWhatsapp,
} from 'react-icons/fa';
import { ShieldCheck, Award, Sparkles } from 'lucide-react';

export const HubHome: React.FC = () => {
  const { data } = useQuery(GET_DIVISIONS);
  const divisions: Division[] = data?.divisions || DIVISIONS_DATA;

  const coreValues = [
    {
      title: 'Professionalism',
      desc: 'Maintaining rigorous professional standards in our planning, communication, and service delivery across all verticals.',
    },
    {
      title: 'Integrity',
      desc: 'Conducting business with uncompromising honesty, operational transparency, and corporate accountability.',
    },
    {
      title: 'Quality',
      desc: 'Striving continually to meet agreed engineering requirements and regulatory statutory standards.',
    },
    {
      title: 'Reliability',
      desc: 'Being a dependable partner to individuals, institutions, and corporate organizations across Ghana.',
    },
    {
      title: 'Safety & Responsibility',
      desc: 'Promoting responsible practices in driver education, engineering, construction, and mining support activities.',
    },
    {
      title: 'Customer Focus',
      desc: 'Putting client objectives, safety, and long-term satisfaction at the exact center of our service philosophy.',
    },
  ];

  const methodology = [
    { step: '01', title: 'UNDERSTAND', desc: 'Identify client objectives, scope, regulatory parameters, and expected outcomes.' },
    { step: '02', title: 'PLAN', desc: 'Develop a practical approach coordinating technical personnel, timelines, and deliverables.' },
    { step: '03', title: 'EXECUTE', desc: 'Carry out agreed activities with technical capability, communication, and accountability.' },
    { step: '04', title: 'DELIVER', desc: 'Complete agreed scope with precision, client validation, and lasting relationship value.' },
  ];

  return (
    <div className="bg-white">
      {/* PARENT CORPORATE HERO */}
      <section className="relative bg-gradient-to-br from-reho-navy-950 via-reho-navy-900 to-slate-900 text-white pt-20 pb-28 sm:pb-36 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-reho-cobalt-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-reho-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-slate-800/80 border border-slate-700 px-4 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-reho-gold-400 animate-pulse"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-reho-gold-400">
                  Rehotech Ghana Limited • Corporate Ecosystem
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
                Engineering Progress ·{' '}
                <span className="text-gradient-cobalt">Driving Solutions</span> ·{' '}
                <span className="text-gradient-gold">Building Futures</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                A Ghanaian multi-enterprise dedicated to practical, client-centered solutions across accredited driver education, vehicle documentation, civil engineering, and mining support.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/driving-school"
                  className="w-full sm:w-auto px-8 py-4 rounded-btn font-bold text-sm bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white uppercase tracking-wider shadow-glow-cobalt transition-all flex items-center justify-center"
                >
                  <FaGraduationCap className="mr-2 text-base" /> Explore Driving School (Division 1)
                </Link>

                <Link
                  to="/about"
                  className="w-full sm:w-auto px-7 py-4 rounded-btn font-bold text-sm bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors flex items-center justify-center"
                >
                  Corporate Profile & Story <FaArrowRight className="ml-2 text-xs" />
                </Link>
              </div>

              {/* Quick stats / metrics */}
              <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-center lg:justify-start gap-8 text-xs text-slate-400">
                <div>
                  <span className="block text-2xl font-display font-bold text-white">5+</span>
                  <span>Business Verticals</span>
                </div>
                <div>
                  <span className="block text-2xl font-display font-bold text-reho-gold-400">100%</span>
                  <span>DVLA Compliant</span>
                </div>
                <div>
                  <span className="block text-2xl font-display font-bold text-emerald-400">Kumasi & Accra</span>
                  <span>Regional Footprint</span>
                </div>
              </div>
            </div>

            {/* Emblem Card */}
            <div className="lg:col-span-4">
              <div className="bg-slate-800/60 rounded-card p-6 sm:p-8 border border-slate-700 shadow-ambient-lg backdrop-blur-md text-center space-y-4">
                <div className="w-24 h-24 rounded-2xl bg-white p-2 mx-auto shadow-md">
                  <img
                    src="/logo.jpeg"
                    alt="Rehotech Ghana Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Corporate Governance
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Founded and led by <strong>Mr. Stephen Otoo</strong>, Rehotech operates with an unwavering commitment to integrity, safety, and sustainable national progress.
                </p>
                <div className="pt-2 text-xs text-reho-gold-400 font-semibold">
                  Headquartered in Kumasi, Ashanti Region
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MULTI-BUSINESS VERTICALS MATRIX */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-reho-cobalt-600 bg-reho-cobalt-50 px-3 py-1 rounded-full border border-reho-cobalt-200 inline-block mb-3">
              Corporate Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-reho-navy-900 tracking-tight">
              Our Divisions & Strategic Capabilities
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Each division operates under unified corporate governance, shared quality standards, and dedicated client management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((div) => {
              const isActive = div.status === 'active';
              return (
                <div
                  key={div.id}
                  className={`bg-white rounded-card p-7 shadow-ambient border transition-all duration-300 flex flex-col justify-between ${
                    isActive
                      ? 'border-reho-cobalt-400 ring-2 ring-reho-cobalt-500/20 shadow-ambient-lg'
                      : 'border-slate-200 opacity-95 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {isActive ? 'Active Launch • Division 01' : 'Strategic Expansion'}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-reho-navy-900 mb-2">
                      {div.name}
                    </h3>
                    <p className="text-xs text-slate-500 italic mb-4">
                      "{div.tagline}"
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed mb-6">
                      {div.shortDescription}
                    </p>

                    <div className="space-y-2 border-t border-slate-100 pt-4 mb-6">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        Core Focus:
                      </span>
                      {div.features.slice(0, 3).map((f, i) => (
                        <div key={i} className="flex items-center space-x-2 text-xs text-slate-700">
                          <FaCheckCircle className="text-reho-cobalt-500 text-[11px] shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    {isActive ? (
                      <Link
                        to="/driving-school"
                        className="w-full py-2.5 px-4 rounded-btn font-bold text-xs uppercase tracking-wider bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white flex items-center justify-center transition-colors shadow-sm"
                      >
                        Enter Driving School Portal <FaArrowRight className="ml-2 text-xs" />
                      </Link>
                    ) : (
                      <Link
                        to="/businesses"
                        className="w-full py-2.5 px-4 rounded-btn font-semibold text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                      >
                        View Division Scope
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOUNDER & CEO MESSAGE SPOTLIGHT */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="bg-reho-navy-950 text-white rounded-card p-8 sm:p-12 shadow-ambient-lg border border-slate-800 relative overflow-hidden">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-reho-gold-400 block mb-3">
                Message from the Founder / CEO
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold mb-6 leading-snug">
                “Building a company that clients can rely on for practical solutions, professional service, and lasting business relationships.”
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>
                  At Rehotech Ghana Limited, we recognize that every client and project has unique requirements. Our fundamental responsibility is therefore to understand those requirements, respond with appropriate solutions, and execute our services with professionalism, efficiency, and accountability.
                </p>
                <p>
                  As we grow, we remain committed to strengthening our capabilities, developing strategic relationships, and creating enduring value for our clients and partners across Ghana.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-bold text-white">Mr. Stephen Otoo</h4>
                  <p className="text-xs text-reho-gold-400">Founder / CEO, Rehotech Ghana Limited</p>
                </div>
                <Link
                  to="/about"
                  className="text-xs font-bold text-slate-300 hover:text-white flex items-center"
                >
                  Read Full Corporate Story <FaArrowRight className="ml-1.5 text-[10px]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE METHODOLOGY CYCLE */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-reho-cobalt-600 bg-reho-cobalt-50 px-3 py-1 rounded-full inline-block mb-3">
              Delivery Framework
            </span>
            <h2 className="text-3xl font-display font-extrabold text-reho-navy-900 tracking-tight">
              Our 4-Stage Methodology
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Our service philosophy is built around a simple, disciplined delivery cycle: UNDERSTAND · PLAN · EXECUTE · DELIVER.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {methodology.map((m, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-card border border-slate-200 shadow-sm relative group hover:border-reho-cobalt-300 transition-colors"
              >
                <div className="text-3xl font-mono font-extrabold text-slate-200 group-hover:text-reho-cobalt-500 transition-colors mb-2">
                  {m.step}
                </div>
                <h3 className="text-base font-bold text-reho-navy-900 mb-2">
                  {m.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE CORPORATE VALUES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block mb-3">
              Guiding Principles
            </span>
            <h2 className="text-3xl font-display font-extrabold text-reho-navy-900 tracking-tight">
              Corporate Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((v, idx) => (
              <div
                key={idx}
                className="p-6 rounded-card border border-slate-200/80 bg-slate-50/50"
              >
                <h3 className="text-base font-bold text-reho-navy-900 mb-2 flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-2 text-reho-cobalt-600" />
                  {v.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
