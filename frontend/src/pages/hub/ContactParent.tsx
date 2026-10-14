import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SUBMIT_CONTACT_ENQUIRY } from '../../graphql/mutations';
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaClock,
  FaCheckCircle,
} from 'react-icons/fa';
import { ShieldCheck } from 'lucide-react';

export const ContactParent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    division: 'Driving School & Licensing',
    subject: '',
    message: '',
  });

  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketId: string;
    message: string;
  } | null>(null);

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
        window.scrollTo({ top: 200, behavior: 'smooth' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-reho-cobalt-600 bg-reho-cobalt-50 px-3 py-1 rounded-full border border-reho-cobalt-200 inline-block mb-3">
            Client Services & Inquiries
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-reho-navy-900 tracking-tight">
            Contact Rehotech Ghana Limited
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Connect with our headquarters in Kumasi or our Accra regional training and operations hub.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Col 1: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-card shadow-ambient border border-slate-200 p-8 sm:p-10">
            {submittedTicket ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl">
                  <FaCheckCircle />
                </div>
                <h3 className="text-2xl font-bold text-reho-navy-900">
                  Enquiry Dispatched Successfully
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  {submittedTicket.message}
                </p>
                <div className="inline-block bg-slate-100 px-4 py-2 rounded-lg text-xs font-mono font-bold text-slate-700">
                  Tracking Ticket: {submittedTicket.ticketId}
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmittedTicket(null)}
                    className="px-6 py-2.5 bg-reho-cobalt-600 text-white rounded-btn text-xs font-bold"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Stephen Mensah"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="stephen@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="024 374 4631"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Business Division Routing *
                    </label>
                    <select
                      name="division"
                      value={formData.division}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                    >
                      <option>Driving School & Licensing (Division 1)</option>
                      <option>Civil Engineering Works</option>
                      <option>Road & Building Construction</option>
                      <option>Mining Support Services</option>
                      <option>Market Evaluation & Consultation</option>
                      <option>General Corporate Administration</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Brief description of your inquiry"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Message / Project Details *
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can Rehotech assist your personal or corporate requirements?"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white font-bold rounded-btn text-xs uppercase tracking-wider shadow-sm transition-colors disabled:opacity-50"
                >
                  {loading ? 'Transmitting Message...' : 'Submit Official Enquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Col 2: Branch Info & Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-reho-navy-950 text-white rounded-card shadow-ambient-lg p-8 border border-slate-800 space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-3 flex items-center">
                <ShieldCheck className="w-4 h-4 mr-2 text-reho-gold-400" />
                Office Locations & Desks
              </h3>

              <div className="space-y-4 text-xs text-slate-300">
                <div className="flex items-start space-x-3">
                  <FaMapMarkerAlt className="text-reho-gold-400 mt-1 shrink-0 text-base" />
                  <div>
                    <strong className="text-white block text-sm">
                      Corporate Headquarters (Ashanti):
                    </strong>
                    <span>Kumasi, Ashanti Region, Ghana</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <FaMapMarkerAlt className="text-reho-cobalt-400 mt-1 shrink-0 text-base" />
                  <div>
                    <strong className="text-white block text-sm">
                      Accra Regional Enclave & Depot:
                    </strong>
                    <span>East Legon (Opposite UPSA), Greater Accra</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 pt-2">
                  <FaPhoneAlt className="text-reho-gold-400 shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">Primary Telephone:</span>
                    <a href="tel:0243744631" className="text-white font-bold hover:underline">
                      024 374 4631
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <FaWhatsapp className="text-emerald-400 shrink-0 text-base" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">WhatsApp Live Desk:</span>
                    <a
                      href="https://wa.me/233243744631"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 font-bold hover:underline"
                    >
                      +233 24 374 4631
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <FaEnvelope className="text-slate-400 shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">Corporate Email:</span>
                    <a href="mailto:info@rehotechgh.com" className="text-slate-200 hover:underline">
                      info@rehotechgh.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 pt-2 border-t border-slate-800">
                  <FaClock className="text-slate-400 shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">Operating Hours:</span>
                    <span>Monday – Saturday: 7:00 AM – 6:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Map Embed Visual */}
            <div className="bg-white rounded-card shadow-ambient border border-slate-200 p-6 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Google Business Profile Map
              </span>
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-video bg-slate-100 flex items-center justify-center text-slate-400 text-xs text-center p-4">
                <div>
                  <FaMapMarkerAlt className="text-3xl text-reho-cobalt-600 mx-auto mb-2" />
                  <strong className="text-slate-700 block">Rehotech Accra & Kumasi Training Hubs</strong>
                  <span>East Legon, Opposite UPSA & Kumasi Central</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
