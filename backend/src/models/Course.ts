import mongoose, { Schema, Document } from 'mongoose';

export interface ICourse extends Document {
  id: string;
  code: string;
  title: string;
  slug: string;
  category: string;
  duration: string;
  theoryHours: string;
  practicalHours: string;
  price?: number;
  isPopular?: boolean;
  summary: string;
  description: string;
  curriculum: string[];
  prerequisites: string[];
  certification: string;
}

const CourseSchema = new Schema<ICourse>(
  {
    id: { type: String, required: true, unique: true },
    code: { type: String, required: true },
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    duration: { type: String, required: true },
    theoryHours: { type: String, required: true },
    practicalHours: { type: String, required: true },
    price: { type: Number },
    isPopular: { type: Boolean, default: false },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    curriculum: [{ type: String }],
    prerequisites: [{ type: String }],
    certification: { type: String, required: true },
  },
  { timestamps: true }
);

export const Course = mongoose.model<ICourse>('Course', CourseSchema);
