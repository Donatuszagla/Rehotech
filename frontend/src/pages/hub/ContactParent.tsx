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
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3 mb-2">
            Contact Rehotech Ghana
          </h1>
          <p className="text-gray-600 text-sm">
            Have an enquiry about our driver training, accident claims, mining support, construction, car rental, towing, or insurance assessment services? Contact us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-6">
              <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
                Corporate Office Details
              </h3>

              <div className="flex items-start gap-3">
                <FaPhoneAlt className="text-blue-700 text-sm mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Phone Support</h4>
                  <p className="text-xs text-gray-500">Mon - Sat, 7:00 AM - 6:00 PM</p>
                  <a href="tel:0243744631" className="text-sm font-semibold text-blue-700 hover:underline">
                    024 374 4631
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaWhatsapp className="text-green-600 text-base mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-gray-900">WhatsApp Desk</h4>
                  <p className="text-xs text-gray-500">Quick replies & booking assistance</p>
                  <a
                    href="https://wa.me/233243744631"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-green-700 hover:underline"
                  >
                    +233 24 374 4631
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaEnvelope className="text-blue-700 text-sm mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Email Enquiries</h4>
                  <p className="text-xs text-gray-500">Official correspondence</p>
                  <a href="mailto:info@rehotechgh.com" className="text-sm font-semibold text-gray-800 hover:underline">
                    info@rehotechgh.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-gray-100 pt-4">
                <FaMapMarkerAlt className="text-blue-700 text-base mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Office Locations</h4>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    <strong>Kumasi (HQ):</strong> Ahodwo / Danyame Road, Ashanti Region.<br />
                    <strong>Accra Hub:</strong> East Legon / UPSA Enclave, Greater Accra.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            {submittedTicket ? (
              <div className="bg-white border border-gray-200 rounded-lg p-8 text-center shadow-sm">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl">
                  <FaCheckCircle />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-gray-500 mb-4 font-mono">
                  Ticket Reference: {submittedTicket.ticketId}
                </p>
                <p className="text-sm text-gray-600 mb-6">
                  {submittedTicket.message}
                </p>
                <button
                  onClick={() => setSubmittedTicket(null)}
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-6 py-2.5 rounded transition"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-4"
              >
                <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-4">
                  Send Us a Direct Message
                </h3>

                {errorMessage && (
                  <div className="p-3.5 bg-red-50 border border-red-200 rounded text-xs text-red-800 flex items-start gap-2">
                    <span className="font-semibold flex-1">{errorMessage}</span>
                    <button
                      type="button"
                      onClick={() => setErrorMessage(null)}
                      className="text-red-700 hover:text-red-900 font-bold ml-2 underline"
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Mensah"
                      className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 024 123 4567"
                      className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Department / Service
                    </label>
                    <select
                      name="division"
                      value={formData.division}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                    >
                      <option value="Driving School & Consultancy">Driving School & Consultancy</option>
                      <option value="Motor Accident Claims Assistance">Motor Accident Claims Assistance</option>
                      <option value="Mining Support Services">Mining Support Services</option>
                      <option value="Building Construction & Property Management">Building Construction & Property Management</option>
                      <option value="Car Rental & Vehicle Towing">Car Rental & Vehicle Towing</option>
                      <option value="Insurance Assessor & Vehicle Evaluation">Insurance Assessor & Vehicle Evaluation</option>
                      <option value="Executive Office / Partnerships">Executive Office / Partnerships</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Enrollment enquiry for weekend cohort"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2.5 rounded text-sm transition"
                >
                  {loading ? 'Sending Message...' : 'Submit Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
