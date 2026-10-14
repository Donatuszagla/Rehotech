import mongoose, { Schema, Document } from 'mongoose';

export interface IContactEnquiry extends Document {
  ticketId: string;
  name: string;
  email: string;
  phone: string;
  division: string;
  subject?: string;
  message: string;
  status: string;
  resolvedAt?: Date;
}

const ContactEnquirySchema = new Schema<IContactEnquiry>(
  {
    ticketId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    division: { type: String, required: true },
    subject: { type: String },
    message: { type: String, required: true },
    status: {
      type: String,
      required: true,
      enum: ['open', 'in-review', 'resolved', 'closed'],
      default: 'open',
    },
    resolvedAt: { type: Date },
  },
  { timestamps: true }
);

export const ContactEnquiry = mongoose.model<IContactEnquiry>(
  'ContactEnquiry',
  ContactEnquirySchema
);
