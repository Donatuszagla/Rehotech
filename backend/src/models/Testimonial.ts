import mongoose, { Schema, Document } from 'mongoose';

export interface ITestimonial extends Document {
  id: string;
  name: string;
  location: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
  courseTaken: string;
  avatarUrl?: string;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    location: { type: String, required: true },
    role: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    date: { type: String, required: true },
    comment: { type: String, required: true },
    courseTaken: { type: String, required: true },
    avatarUrl: { type: String },
  },
  { timestamps: true }
);

export const Testimonial = mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);
