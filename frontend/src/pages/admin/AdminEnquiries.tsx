import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { ADMIN_GET_ENQUIRIES, ADMIN_UPDATE_ENQUIRY_STATUS } from '../../graphql/adminQueries';
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaSync,
} from 'react-icons/fa';
import { motion } from 'framer-motion';

export const AdminEnquiries: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const { data, loading, refetch } = useQuery(ADMIN_GET_ENQUIRIES, {
    fetchPolicy: 'network-only',
  });

  const [updateStatus] = useMutation(ADMIN_UPDATE_ENQUIRY_STATUS);

  const enquiries = data?.contactEnquiries || [];

  const filteredEnquiries = enquiries.filter((e: any) => {
    if (statusFilter === 'All') return true;
    if (statusFilter === 'Resolved') return e.status === 'Resolved';
    if (statusFilter === 'New') return e.status === 'New' || e.status === 'Pending';
    return e.status === statusFilter;
  });

  const handleStatusChange = async (ticketId: string, newStatus: string) => {
    try {
      await updateStatus({
        variables: { ticketId, status: newStatus },
      });
      refetch();
    } catch (err) {
      console.error('Failed to update enquiry status:', err);
    }
  };

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs"
      >
        <div>
          <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-wider block mb-1">
            Support Desk
          </span>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Inquiries &amp; Tickets
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Website inquiries and admission request tickets.
          </p>
        </div>

        <button
          onClick={() => refetch()}
          className="self-start sm:self-auto px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition inline-flex items-center gap-1.5"
        >
          <FaSync className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5">
        {['All', 'New', 'Contacted', 'Resolved'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              statusFilter === st
                ? 'bg-blue-700 text-white font-semibold shadow-2xs'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {st} ({st === 'All' ? enquiries.length : enquiries.filter((e: any) => (st === 'New' ? e.status === 'New' || e.status === 'Pending' : e.status === st)).length})
          </button>
        ))}
      </div>

      {/* Inquiries Table / List */}
      <div className="bg-white rounded-2xl border border-gray-200 divide-y divide-gray-100 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500 text-xs">
            Loading inquiries...
          </div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-xs">
            No inquiries found matching "{statusFilter}".
          </div>
        ) : (
          filteredEnquiries.map((ticket: any) => (
            <div key={ticket.ticketId || ticket.id} className="p-4 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold bg-gray-100 text-gray-700 px-2 py-0.5 rounded border border-gray-200">
                    {ticket.ticketId}
                  </span>
                  <span className="text-xs font-bold text-gray-900">{ticket.name}</span>
                  <span className="text-[11px] text-gray-500">
                    ({ticket.division || 'Driving School'})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-gray-400">
                    {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'Recent'}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${
                      ticket.status === 'Resolved'
                        ? 'bg-green-50 text-green-700 border-green-200'
                        : ticket.status === 'Contacted'
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {ticket.status}
                  </span>
                </div>
              </div>

              <div className="text-xs text-gray-800 font-medium">
                {ticket.subject || 'General Inquiry'}
              </div>
              <p className="text-xs text-gray-600 bg-gray-50 p-2.5 rounded border border-gray-100">
                {ticket.message}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-xs">
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${ticket.phone}`}
                    className="inline-flex items-center gap-1 text-gray-700 hover:text-blue-700 font-medium"
                  >
                    <FaPhoneAlt className="text-[10px]" /> {ticket.phone}
                  </a>
                  <span>•</span>
                  <a
                    href={`https://wa.me/233${ticket.phone?.replace(/\D/g, '').slice(-9)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-green-700 hover:underline font-medium"
                  >
                    <FaWhatsapp className="text-xs" /> WhatsApp
                  </a>
                  <span>•</span>
                  <a
                    href={`mailto:${ticket.email}`}
                    className="inline-flex items-center gap-1 text-blue-700 hover:underline font-medium"
                  >
                    <FaEnvelope className="text-[10px]" /> {ticket.email}
                  </a>
                </div>

                <div className="flex items-center gap-1.5 self-end sm:self-auto">
                  <span className="text-[11px] text-gray-400">Status:</span>
                  <button
                    onClick={() => handleStatusChange(ticket.ticketId, 'Contacted')}
                    className="px-2 py-0.5 text-[11px] font-medium border border-gray-300 hover:bg-gray-50 rounded"
                  >
                    Mark Contacted
                  </button>
                  <button
                    onClick={() => handleStatusChange(ticket.ticketId, 'Resolved')}
                    className="px-2 py-0.5 text-[11px] font-semibold bg-gray-800 hover:bg-gray-900 text-white rounded"
                  >
                    Mark Resolved
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
