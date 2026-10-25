import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SUBMIT_CONTACT_ENQUIRY } from '../../graphql/mutations';
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';

export const ContactParent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    division: 'Driving School & Consultancy',
    subject: '',
    message: '',
  });

  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketId: string;
    message: string;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [submitEnquiry, { loading }] = useMutation(SUBMIT_CONTACT_ENQUIRY);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    try {
      const res = await submitEnquiry({
        variables: {
          input: formData,
        },
      });

      if (res.data?.submitContactEnquiry?.success) {
        setSubmittedTicket({
          ticketId: res.data.submitContactEnquiry.ticketId,
          message: res.data.submitContactEnquiry.message,
        });
        window.scrollTo({ top: 100, behavior: 'smooth' });
      } else {
        setErrorMessage(
          res.data?.submitContactEnquiry?.message ||
          'Message submission could not be completed. Please call 024 374 4631.'
        );
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(
        err?.message || 'Error transmitting your message. Please call our direct line at 024 374 4631.'
      );
    }
  };

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
            Get In Touch
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mt-1">
            Contact Rehotech Ghana
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            Inquire about driver education, corporate fleet training, accident claims, towing, or construction services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
              <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">
                Office Information
              </h3>

              <div className="flex items-start gap-3">
                <FaPhoneAlt className="text-blue-700 text-xs mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-xs text-gray-900">Phone Support</h4>
                  <p className="text-[11px] text-gray-400">Mon - Sat, 7:00 AM - 6:00 PM</p>
                  <a href="tel:0243744631" className="text-xs font-semibold text-blue-700 hover:underline">
                    024 374 4631
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaWhatsapp className="text-green-600 text-sm mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-bold text-xs text-gray-900">WhatsApp Desk</h4>
                  <p className="text-[11px] text-gray-400">Quick answers &amp; booking</p>
                  <a
                    href="https://wa.me/233243744631"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-green-700 hover:underline"
                  >
                    +233 24 374 4631
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaEnvelope className="text-blue-700 text-xs mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-xs text-gray-900">Email</h4>
                  <a href="mailto:info@rehotechgh.com" className="text-xs text-blue-700 hover:underline">
                    info@rehotechgh.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-blue-700 text-xs mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-xs text-gray-900">Locations</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Kumasi (Ahodwo / Danyame Road)<br />
                    Accra (East Legon / UPSA Road)<br />
                    Takoradi &amp; Nkawkaw
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
              {submittedTicket ? (
                <div className="border border-green-200 rounded-lg p-6 text-center space-y-3">
                  <FaCheckCircle className="text-green-600 text-3xl mx-auto" />
                  <h3 className="text-lg font-bold text-gray-900">Message Received</h3>
                  <p className="text-xs text-gray-600">{submittedTicket.message}</p>
                  <p className="text-xs font-mono font-bold text-blue-700">
                    Ticket ID: {submittedTicket.ticketId}
                  </p>
                  <button
                    onClick={() => setSubmittedTicket(null)}
                    className="mt-4 text-xs text-blue-700 font-semibold hover:underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-base font-bold text-gray-900 mb-2">
                    Send an Enquiry
                  </h3>

                  {errorMessage && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs border border-gray-300 rounded focus:border-blue-700 focus:outline-none"
                        placeholder="e.g. Kwame Mensah"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs border border-gray-300 rounded focus:border-blue-700 focus:outline-none"
                        placeholder="024 123 4567"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs border border-gray-300 rounded focus:border-blue-700 focus:outline-none"
                        placeholder="kwame@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Service of Interest
                      </label>
                      <select
                        name="division"
                        value={formData.division}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs border border-gray-300 rounded focus:border-blue-700 focus:outline-none"
                      >
                        <option>Driving School &amp; Consultancy</option>
                        <option>Auto Klinick: Motor Accident Claims</option>
                        <option>Auto Klinick: Insurance Assessor</option>
                        <option>Car Rental &amp; Vehicle Towing</option>
                        <option>Mining Support Services</option>
                        <option>Building Construction &amp; Property</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs border border-gray-300 rounded focus:border-blue-700 focus:outline-none"
                      placeholder="Brief subject"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs border border-gray-300 rounded focus:border-blue-700 focus:outline-none"
                      placeholder="How can we assist you?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-6 py-2.5 rounded transition disabled:opacity-50"
                  >
                    {loading ? 'Submitting...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactParent;
