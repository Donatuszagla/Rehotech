import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

export const AboutParent: React.FC = () => {
  const whyChooseUs = [
    {
      title: 'Integrated Services',
      desc: 'Versatile service delivery across driver education, vehicle documentation, engineering, construction, and mining support.',
    },
    {
      title: 'Client-Centered Delivery',
      desc: 'Structured around understanding and responding directly to individual and corporate client requirements.',
    },
    {
      title: 'Professional Conduct',
      desc: 'A firm commitment to integrity, transparent pricing, and ethical service delivery.',
    },
    {
      title: 'Practical Solutions',
      desc: 'Focus on efficient and realistic solutions aligned directly with client budgets, timelines, and statutory objectives.',
    },
    {
      title: 'Long-Term Relationships',
      desc: 'Built on mutual trust, organizational accountability, and sustainable partnerships.',
    },
  ];

  const industriesServed = [
    'Private individuals and first-time learners',
    'Corporate organizations and commercial fleets',
    'Construction companies and contractors',
    'Mining firms and logistics operators',
    'Property developers and estate planners',
    'Educational institutions and public organizations',
  ];

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            About Rehotech
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3 mb-3">
            About Rehotech Ghana Limited
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Founded by Mr. Stephen Otoo, Rehotech Ghana Limited is an Ghanaian corporate enterprise with its corporate headquarters in Kumasi, Ashanti Region, and regional outreach hubs across Greater Accra and Ghana.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block mb-2">
              Our Vision
            </span>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Driving Solutions, Building Futures
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To be recognized as a leading indigenous multidisciplinary solutions company in Ghana, delivering high-value services that improve safety, build infrastructure, and empower individuals and enterprises.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block mb-2">
              Our Mission
            </span>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Commitment to Excellence & Safety
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To provide accessible, high-standard professional services through disciplined teamwork, modern technology, and customer-first execution across all our operating divisions.
            </p>
          </div>
        </div>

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
        <div className="bg-blue-800 text-white rounded-lg p-8 text-center max-w-3xl mx-auto">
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
