import React, { useState } from 'react';
import { FaWhatsapp, FaPhoneAlt, FaComments, FaTimes } from 'react-icons/fa';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = '233243744631';
  const defaultMessage = 'Hello Rehotech, I would like to enquire about your driving courses and enrollment details.';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Quick Chat Popup */}
      {isOpen && (
        <div className="mb-4 w-72 sm:w-80 bg-white rounded-card shadow-ambient-lg border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-3">
          <div className="bg-reho-navy-950 p-4 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xl">
                  <FaWhatsapp />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">Rehotech Support Desk</h4>
                <p className="text-[11px] text-emerald-400">Online • Typically replies in 5m</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <FaTimes />
            </button>
          </div>

          <div className="p-4 bg-slate-50 text-xs text-slate-700 space-y-3">
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm leading-relaxed">
              Hello! 👋 Welcome to <strong className="text-reho-navy-900">Rehotech Ghana</strong>. How can we assist you today?
              <div className="text-[10px] text-slate-400 text-right mt-1">Direct Help Desk</div>
            </div>

            <div className="space-y-1.5 pt-1">
              <a
                href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
                  'Hello, I want to enroll in the Beginner Driving Course.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-btn font-bold text-xs transition-colors shadow-sm"
              >
                Chat on WhatsApp (+233 24 374 4631)
              </a>

              <a
                href="tel:0243744631"
                className="block text-center py-2 px-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-btn font-semibold text-xs transition-colors flex items-center justify-center"
              >
                <FaPhoneAlt className="mr-1.5 text-[10px] text-reho-cobalt-600" /> Call Directly: 024 374 4631
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-ambient-lg transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-emerald-300"
        aria-label="Open WhatsApp Chat"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-400"></span>
        </span>
        <FaWhatsapp className="text-3xl" />
      </button>
    </div>
  );
};
