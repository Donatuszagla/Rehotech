import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaPhoneAlt, FaWhatsapp, FaCar, FaHandsHelping, FaTools, FaBuilding } from 'react-icons/fa';

export const AboutParent: React.FC = () => {
  const whyChooseUs = [
    {
      title: 'Driving School & Consultancy',
      slogan: 'Rehotech — Your Journey, Our Commitment.',
      desc: 'Specialised driver training for individuals and corporate organisations, DVLA licensing facilitation, defensive driving, and professional road safety consultancy.',
    },
    {
      title: 'Auto Klinick: Motor Accident Claims Assistance',
      slogan: 'Rehotech — Beyond Driving, Beyond Expectations.',
      desc: 'Professional end-to-end guidance, accident damage documentation, and insurer liaison to ensure fair and prompt resolution of claims.',
    },
    {
      title: 'Auto Klinick: Insurance Assessor & Valuation',
      slogan: 'Rehotech — Beyond Driving, Beyond Expectations.',
      desc: 'Certified independent vehicle damage assessment, insurance loss adjustment, pre-purchase inspection, and market valuation reports.',
    },
    {
      title: 'Car Rental & Vehicle Towing',
      slogan: 'Reliable Fleet Hire & 24/7 Roadside Recovery',
      desc: 'Executive and utility fleet for corporate lease and daily hire, vehicle repairs, restoration, plus 24/7 emergency breakdown towing.',
    },
    {
      title: 'Mining Support Services',
      slogan: 'Operational Reliability & Safety Excellence',
      desc: "Dependable site logistics, heavy equipment deployment, and specialized contractor operations compliant with Ghana's mining HSEQ standards.",
    },
    {
      title: 'Building Construction & Property Management',
      slogan: 'Quality Construction & Accommodation Solutions',
      desc: 'Residential, commercial, and institutional building construction, property management, and accommodation solutions across Ghana.',
    },
  ];

  const industriesServed = [
    'Individual learners and licensed drivers',
    'Corporate organisations and commercial fleets',
    'Mining firms and heavy industrial contractors',
    'Insurance companies and motor assessors',
    'Property developers and estate managers',
    'Institutional clients and public agencies',
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ── Hero Banner with Photo Background ─────────────────────────── */}
      <section className="relative py-20 bg-gray-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center animate-kenburns"
          style={{ backgroundImage: "url('/images/parallax-fleet.jpg')" }}
        />
        <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-900/60 border border-blue-400/30 px-3.5 py-1 rounded-full inline-block mb-3">
            REHOTECH — FROM YOUR FIRST DRIVE TO EVERY TURN IN LIFE
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-2">
            One Partner. Multiple Solutions.<br />A Lifetime of Support.
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-blue-200 tracking-wide uppercase mb-4">
            RehoTech: Since 2016, Your Trusted Partner Every Step of the Way
          </p>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            Established in 2016, RehoTech Ghana Limited is a customer-focused company dedicated to delivering integrated, reliable, and affordable solutions at competitive prices to individuals and businesses.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        {/* Stakeholder Corporate Profile Narrative */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-10 shadow-sm mb-16 max-w-5xl mx-auto space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base">
          <div className="border-b border-gray-100 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
              Corporate Overview
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mt-2">
              Our Journey, Our Commitment. Your Needs, Our Priority.
            </h2>
          </div>

          <p className="font-medium text-gray-900 text-base sm:text-lg border-l-4 border-blue-700 pl-4 py-1.5 bg-blue-50/50 rounded-r">
            Established in 2016, RehoTech Ghana Limited is a customer-focused company dedicated to delivering integrated, reliable, and affordable solutions at competitive prices to individuals and businesses.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex items-start gap-3.5">
              <FaCar className="text-blue-700 text-xl shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm mb-1.5">
                  From First Drive to Professional Career
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  From your first driving lesson to becoming a skilled and professional driver, RehoTech supports you every step of the way. Our services include driver training and recruitment, assistance with driver’s licence acquisition, vehicle acquisition, and the processing of essential vehicle documentation. We also provide assistance with motor insurance claims and related services.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex items-start gap-3.5">
              <FaHandsHelping className="text-blue-700 text-xl shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm mb-1.5">
                  FREE Client Registration
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Through FREE registration with RehoTech, clients may access support when unforeseen circumstances arise, subject to the applicable terms and conditions.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex items-start gap-3.5">
              <FaTools className="text-blue-700 text-xl shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm mb-1.5">
                  Automotive Care &amp; Mobility Continuity
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Our automotive support services include competitively priced vehicle towing and recovery, car rental, vehicle repairs, and restoration. When a client’s vehicle is undergoing repairs following an accident, special car rental arrangements may be available to help maintain mobility while the insurance claim is being processed and the vehicle is restored.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex items-start gap-3.5">
              <FaBuilding className="text-blue-700 text-xl shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm mb-1.5">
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

          <div className="bg-blue-900 text-white rounded p-4 text-center font-bold text-xs sm:text-sm tracking-wide shadow-sm">
            REHOTECH GHANA LIMITED — Your Journey, Our Commitment. Your Needs, Our Priority.
          </div>
        </div>

        {/* Mission & Vision with Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="h-48 overflow-hidden">
              <img
                src="/images/parallax-fleet.jpg"
                alt="Rehotech Corporate Fleet"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block mb-1">
                Our Vision
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Delivering Reliable Services Across Industries
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                To be Ghana’s premier indigenous solutions company across driver education, accident claims facilitation, mining support, car rental, vehicle recovery, and construction — recognized for safety, operational integrity, and client trust.
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="h-48 overflow-hidden">
              <img
                src="/images/hero-lesson.jpg"
                alt="Rehotech Specialised Driver Training"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block mb-1">
                Our Mission
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Professionalism, Safety &amp; Service Excellence
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                At Rehotech Ghana Limited, we are committed to professionalism, safety, efficiency, and service excellence. Through our dedication to quality service delivery and customer satisfaction, we strive to build lasting relationships with our clients while providing practical solutions that meet their diverse needs.
              </p>
            </div>
          </div>
        </div>

        {/* ── Parallax Break (Step Ahead Style) ─────────────────────────── */}
        <section
          className="parallax-bg relative py-16 text-white my-12 rounded-xl overflow-hidden"
          style={{ backgroundImage: "url('/images/hero-lesson.jpg')" }}
        >
          <div className="absolute inset-0 bg-blue-950/85" />
          <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300 block mb-2">
              REHOTECH GHANA LIMITED
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">
              One Partner. Multiple Solutions. A Lifetime of Support.
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
              RehoTech: Since 2016, Your Trusted Partner Every Step of the Way.
            </p>
          </div>
        </section>

        {/* Core Strengths */}
        <div className="mb-16 max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Why Work With Rehotech
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-base text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-xs text-blue-700 font-semibold italic mb-2">{item.slogan}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Industries Served */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 max-w-3xl mx-auto text-center mb-16">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Industries We Serve</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-sm text-gray-700 max-w-xl mx-auto">
            {industriesServed.map((ind, i) => (
              <div key={i} className="flex items-center gap-2">
                <FaCheck className="text-blue-700 text-xs shrink-0" />
                <span>{ind}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-blue-800 text-white rounded-lg p-8 text-center max-w-3xl mx-auto shadow-md">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">
            Connect With Our Executive Office
          </h3>
          <p className="text-blue-100 text-sm mb-6">
            Speak directly with our client services directors regarding fleet management, claims advisory, mining support, or group driver certification.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="bg-white text-blue-800 font-bold px-6 py-2.5 rounded text-sm hover:bg-blue-50 transition"
            >
              Reach Out Online
            </Link>
            <a
              href="tel:+233243744631"
              className="border border-white/40 hover:bg-white/10 text-white font-semibold px-5 py-2.5 rounded text-sm transition flex items-center gap-2"
            >
              <FaPhoneAlt className="text-xs" /> Call 024 374 4631
            </a>
            <a
              href="https://wa.me/233243744631"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded text-sm transition flex items-center gap-2"
            >
              <FaWhatsapp className="text-sm" /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
