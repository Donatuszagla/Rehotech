import mongoose, { Schema, Document } from 'mongoose';

export interface IFAQ extends Document {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const FAQSchema = new Schema<IFAQ>(
  {
    id: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { timestamps: true }
);

export const FAQ = mongoose.model<IFAQ>('FAQ', FAQSchema);
