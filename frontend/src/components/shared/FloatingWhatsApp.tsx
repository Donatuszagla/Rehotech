import React, { useState } from 'react';
import { FaWhatsapp, FaPhoneAlt, FaTimes } from 'react-icons/fa';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = '233243744631';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-72 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
          <div className="bg-blue-700 p-4 text-white flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm">Rehotech Support Desk</h4>
              <p className="text-xs text-blue-100">Direct Admissions Help</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-blue-200 hover:text-white text-sm"
              aria-label="Close"
            >
              <FaTimes />
            </button>
          </div>

          <div className="p-4 text-xs space-y-3">
            <p className="text-gray-700 leading-relaxed">
              Hello! Have a question about courses, fees, or registration? Chat with us directly:
            </p>

            <a
              href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
                'Hello Rehotech, I would like to inquire about enrolling in your driving school.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center py-2 px-3 bg-green-600 hover:bg-green-700 text-white rounded font-bold transition"
            >
              Chat on WhatsApp (+233 24 374 4631)
            </a>

            <a
              href="tel:0243744631"
              className="block text-center py-2 px-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded font-semibold transition flex items-center justify-center gap-1.5"
            >
              <FaPhoneAlt className="text-xs text-blue-700" /> Call: 024 374 4631
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-lg flex items-center justify-center text-2xl transition"
        aria-label="Contact via WhatsApp"
      >
        <FaWhatsapp />
      </button>
    </div>
  );
};
