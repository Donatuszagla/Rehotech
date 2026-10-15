import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

export const AboutParent: React.FC = () => {
  const whyChooseUs = [
    {
      title: 'Driving School & Consultancy',
      desc: 'Specialised driver training for individuals and corporate organisations, with DVLA licensing support, defensive driving, and road safety consultancy.',
    },
    {
      title: 'Motor Accident Claims Assistance',
      desc: 'Professional end-to-end guidance, damage documentation, and insurer liaison to ensure fair and prompt resolution of accident claims.',
    },
    {
      title: 'Mining Support Services',
      desc: "Dependable site logistics, heavy equipment deployment, and specialized contractor operations compliant with Ghana's mining HSEQ standards.",
    },
    {
      title: 'Building Construction & Property Management',
      desc: 'Residential, commercial, and institutional building construction, plus property management and facilities oversight across Ghana.',
    },
    {
      title: 'Car Rental & Vehicle Towing',
      desc: 'Executive and utility fleet for corporate lease and daily hire, plus 24/7 emergency breakdown towing and roadside recovery.',
    },
    {
      title: 'Insurance Assessor & Vehicle Evaluation',
      desc: 'Certified independent vehicle damage assessment, insurance loss adjustment, pre-purchase inspection, and market valuation reports.',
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
            Corporate Profile
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
            About Rehotech Ghana Limited
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            Rehotech Ghana Limited is a Ghanaian company committed to delivering reliable, professional, and customer-focused services across multiple industries. We provide a diverse portfolio of services designed to meet the needs of individuals, corporate organisations, and institutional clients.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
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
                To be Ghana’s premier indigenous solutions company across driver education, accident claims facilitation, mining support, car rental, and vehicle recovery — recognized for safety, operational integrity, and client trust.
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
                Professionalism, Safety & Service Excellence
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
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">
              Integrity, Professionalism & Safety Delivery
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
              We provide a diverse portfolio of services — from specialised driver training and motor accident claims to mining support, building construction, car rental, and insurance assessment — built on a foundation of integrity and client trust.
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
              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="font-bold text-base text-gray-900 mb-2">{item.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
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
            Call or visit our offices in Kumasi or Accra to discuss partnerships or enroll in driver education.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
            <a
              href="tel:0243744631"
              className="bg-white text-blue-900 px-5 py-2.5 rounded hover:bg-gray-100 transition inline-flex items-center gap-2"
            >
              <FaPhoneAlt /> 024 374 4631
            </a>
            <a
              href="https://wa.me/233243744631"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-5 py-2.5 rounded hover:bg-green-700 transition inline-flex items-center gap-2"
            >
              <FaWhatsapp /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
