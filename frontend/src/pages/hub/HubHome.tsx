import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaPhone, FaWhatsapp, FaArrowRight, FaShieldAlt, FaCar, FaHandsHelping, FaTools, FaBuilding } from 'react-icons/fa';

const divisions = [
  {
    name: 'Driving School & Consultancy',
    slogan: 'Rehotech — Your Journey, Our Commitment.',
    desc: 'Specialised driver training for individuals and corporate organisations, DVLA licensing facilitation, practical in-car lessons, defensive driving, and professional road safety consultancy.',
    status: 'Actively Enrolling',
    path: '/driving-school',
    image: '/images/hero-lesson.jpg',
    active: true,
  },
  {
    name: 'Auto Klinick: Motor Accident Claims Assistance',
    slogan: 'Rehotech — Beyond Driving, Beyond Expectations.',
    subTagline: 'One Family, Multiple Solutions',
    desc: 'Expert guidance with accident incident documentation, insurer liaison, damage assessment, and prompt claims settlement.',
    status: 'Available',
    path: '/contact?service=accident-claims',
    image: '/images/in-car.jpg',
    active: false,
  },
  {
    name: 'Auto Klinick: Insurance Assessor & Vehicle Evaluation',
    slogan: 'Rehotech — Beyond Driving, Beyond Expectations.',
    subTagline: 'One Family, Multiple Solutions',
    desc: 'Independent vehicle damage assessment, insurance loss adjustment, certified pre-purchase inspection, and market valuation reporting.',
    status: 'Available',
    path: '/contact?service=insurance-assessor',
    image: '/images/parallax-fleet.jpg',
    active: false,
  },
  {
    name: 'Car Rental & Vehicle Towing',
    slogan: 'Reliable Fleet Hire & 24/7 Towing Response',
    desc: 'Executive sedans and SUVs for corporate lease and daily hire, vehicle repairs, restoration, plus 24/7 emergency breakdown towing.',
    status: 'Available',
    path: '/contact?service=car-rental-towing',
    image: '/images/license-success.jpg',
    active: false,
  },
  {
    name: 'Mining Support Services',
    slogan: 'Operational Reliability & Safety Excellence',
    desc: 'Critical site logistics, heavy equipment deployment, personnel transit, and specialized contractor operations compliant with HSEQ standards.',
    status: 'Available',
    path: '/contact?service=mining-support',
    image: '/images/construction.jpg',
    active: false,
  },
  {
    name: 'Building Construction & Property Management',
    slogan: 'Quality Construction & Accommodation Solutions',
    desc: 'Residential, commercial, and institutional building construction, property management, and accommodation solutions across Ghana.',
    status: 'Available',
    path: '/contact?service=building-construction',
    image: '/images/parallax-fleet.jpg',
    active: false,
  },
];

export const HubHome: React.FC = () => {
  return (
    <div>
      {/* ── 1. HERO WITH ANIMATED BACKGROUND PHOTO ─────────────────────── */}
      <section className="relative min-h-[520px] sm:min-h-[580px] overflow-hidden bg-gray-900 text-white flex items-center">
        {/* Background photo with Ken Burns motion */}
        <div
          className="absolute inset-0 bg-cover bg-center animate-kenburns"
          style={{ backgroundImage: "url('/images/parallax-fleet.jpg')" }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/85 to-blue-900/70" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-3xl">
            <span className="inline-block bg-blue-700 text-white text-xs font-bold px-3 py-1 rounded mb-3 uppercase tracking-wider">
              From Your First Drive to Every Turn in Life
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-3 drop-shadow-sm">
              One Partner. Multiple Solutions.<br />A Lifetime of Support.
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-blue-200 tracking-wide uppercase mb-4">
              RehoTech: Since 2016, Your Trusted Partner Every Step of the Way
            </p>
            <p className="text-blue-100 text-base sm:text-lg mb-8 leading-relaxed drop-shadow">
              Established in 2016, RehoTech Ghana Limited is a customer-focused company dedicated to delivering integrated, reliable, and affordable solutions at competitive prices to individuals and businesses. From your first driving lesson to becoming a skilled and professional driver, RehoTech supports you every step of the way.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/driving-school"
                className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded transition shadow-md"
              >
                Visit Driving School
              </Link>
              <Link
                to="/businesses"
                className="bg-white/10 hover:bg-white/20 border border-white/40 text-white font-semibold px-6 py-3 rounded transition backdrop-blur-sm"
              >
                Our Businesses
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 hover:bg-white/20 border border-white/40 text-white font-semibold px-6 py-3 rounded transition backdrop-blur-sm"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WHAT WE DO: VISUAL BUSINESS VERTICALS ───────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
              Operating Divisions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">What We Do</h2>
            <p className="text-gray-600 text-sm mt-2 leading-relaxed">
              We deliver a diverse portfolio of professional services designed to meet the needs of individuals, corporate organisations, and institutional clients across Ghana.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((d) => (
              <div
                key={d.name}
                className={`border rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-300 pro-card-hover group bg-white ${d.active ? 'border-blue-700 ring-2 ring-blue-700/10 shadow-sm' : 'border-gray-200'
                  }`}
              >
                {/* Photo Header */}
                <div className="h-40 overflow-hidden relative">
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span
                    className={`absolute top-3 left-3 text-[11px] font-bold px-2 py-0.5 rounded shadow-sm ${d.active ? 'bg-blue-700 text-white' : 'bg-gray-900/80 text-white'
                      }`}
                  >
                    {d.status}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">{d.name}</h3>
                    {d.slogan && (
                      <p className="text-[11px] font-semibold text-blue-700 italic mb-2">
                        {d.slogan}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 leading-relaxed mb-4">{d.desc}</p>
                  </div>

                  <div>
                    {d.active ? (
                      <Link
                        to={d.path}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800"
                      >
                        Enter Driving School <FaArrowRight className="text-[10px]" />
                      </Link>
                    ) : (
                      <Link
                        to={d.path}
                        className="text-xs text-blue-700 font-semibold hover:underline inline-flex items-center gap-1"
                      >
                        Inquire About Service <FaArrowRight className="text-[10px]" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. PARALLAX FIXED-BACKGROUND STRIP (STEP AHEAD STYLE) ───────── */}
      <section
        className="parallax-bg relative py-20 text-white my-6"
        style={{ backgroundImage: "url('/images/hero-lesson.jpg')" }}
      >
        <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-300 block mb-2">
            REHOTECH GHANA LIMITED
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-3">
            Your Journey, Our Commitment. Your Needs, Our Priority.
          </h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            At RehoTech, we do more than provide services; we build lasting relationships, create opportunities, and stand by our clients when it matters most.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/driving-school/register"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded text-sm transition shadow-lg"
            >
              Enroll in Driver Training
            </Link>
            <Link
              to="/about"
              className="bg-white/10 hover:bg-white/20 border border-white/40 text-white font-semibold px-6 py-3 rounded text-sm transition"
            >
              About Rehotech
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. WHY CHOOSE REHOTECH & STAKEHOLDER PROFILE ────────────────── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded inline-block mb-2">
              Why Choose Rehotech
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-2">
              One Partner. Multiple Solutions. A Lifetime of Support.
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider">
              RehoTech: Since 2016, Your Trusted Partner Every Step of the Way
            </p>
          </div>

          {/* Full Stakeholder Narrative */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-10 shadow-sm mb-10 space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base">
            <p className="font-medium text-gray-900 text-base sm:text-lg border-blue-700 pl-4 py-1.5 bg-blue-50/50 rounded-r">
              Established in 2016, RehoTech Ghana Limited is a customer-focused company dedicated to delivering integrated, reliable, and affordable solutions at competitive prices to individuals and businesses.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex items-start gap-3.5 pro-subtle-lift hover:border-blue-300 hover:bg-blue-50/20 transition-all duration-300 cursor-default group">
                <FaCar className="text-blue-700 text-xl shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5 group-hover:text-blue-700 transition-colors">
                    Complete Driver &amp; Vehicle Support
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    From your first driving lesson to becoming a skilled and professional driver, RehoTech supports you every step of the way. Our services include driver training and recruitment, assistance with driver’s licence acquisition, vehicle acquisition, and the processing of essential vehicle documentation. We also provide assistance with motor insurance claims and related services.
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex items-start gap-3.5 pro-subtle-lift hover:border-blue-300 hover:bg-blue-50/20 transition-all duration-300 cursor-default group">
                <FaHandsHelping className="text-blue-700 text-xl shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5 group-hover:text-blue-700 transition-colors">
                    FREE Client Registration &amp; Standby Support
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Through FREE registration with RehoTech, clients may access support when unforeseen circumstances arise, subject to the applicable terms and conditions.
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex items-start gap-3.5 pro-subtle-lift hover:border-blue-300 hover:bg-blue-50/20 transition-all duration-300 cursor-default group">
                <FaTools className="text-blue-700 text-xl shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5 group-hover:text-blue-700 transition-colors">
                    Automotive Support &amp; Mobility Continuity
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Our automotive support services include competitively priced vehicle towing and recovery, car rental, vehicle repairs, and restoration. When a client’s vehicle is undergoing repairs following an accident, special car rental arrangements may be available to help maintain mobility while the insurance claim is being processed and the vehicle is restored.
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex items-start gap-3.5 pro-subtle-lift hover:border-blue-300 hover:bg-blue-50/20 transition-all duration-300 cursor-default group">
                <FaBuilding className="text-blue-700 text-xl shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5 group-hover:text-blue-700 transition-colors">
                    Beyond the Automotive Sector
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Beyond the automotive sector, RehoTech provides mining support services, building construction, property management, and accommodation solutions.
                  </p>
                </div>
              </div>
            </div>

            <p className="italic text-gray-800 pt-3 border-t border-gray-100 text-center font-medium">
              "At RehoTech, we do more than provide services; we build lasting relationships, create opportunities, and stand by our clients when it matters most."
            </p>

            {/* Official Sign-off Banner */}
            <div className="bg-blue-900 text-white rounded p-4 text-center font-bold text-xs sm:text-sm tracking-wide shadow-sm">
              REHOTECH GHANA LIMITED — Your Journey, Our Commitment. Your Needs, Our Priority.
            </div>
          </div>

          {/* Call to Action Grid */}
          <div className="bg-blue-700 text-white rounded-lg p-8 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-xl sm:text-2xl font-bold mb-2">Ready to Start Driving or Need Support?</h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                Connect with our team in Accra or Kumasi. Free registration is available for drivers, car owners, and corporate fleets.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <Link
                to="/driving-school/register"
                className="bg-white text-blue-700 font-bold px-6 py-3 rounded hover:bg-blue-50 transition text-sm shadow-sm text-center w-full sm:w-auto"
              >
                Register Online
              </Link>
              <a
                href="tel:+233243744631"
                className="bg-blue-800 hover:bg-blue-900 text-white font-semibold px-5 py-3 rounded transition text-sm flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <FaPhone className="text-xs" /> 024 374 4631
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. LOCATION STRIP ─────────────────────────────────────────── */}
      <section className="border-t border-gray-200 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <div>
            <span className="font-semibold text-gray-900">Kumasi (HQ):</span> Ahodwo / Danyame Road, Ashanti Region
          </div>
          <div>
            <span className="font-semibold text-gray-900">Accra Office:</span> East Legon / UPSA Road, Greater Accra
          </div>
          <div>
            <span className="font-semibold text-gray-900">Email:</span>{' '}
            <a href="mailto:info@rehotechgh.com" className="text-blue-700 hover:underline">
              info@rehotechgh.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
