import mongoose, { Schema, Document } from 'mongoose';

export interface IPackage extends Document {
  id: string;
  name: string;
  badge?: string;
  price: number;
  period: string;
  description: string;
  inclusions: string[];
  exclusions?: string[];
  recommendedFor: string;
  isFeatured?: boolean;
}

const PackageSchema = new Schema<IPackage>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    badge: { type: String },
    price: { type: Number, required: true },
    period: { type: String, required: true },
    description: { type: String, required: true },
    inclusions: [{ type: String }],
    exclusions: [{ type: String }],
    recommendedFor: { type: String, required: true },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Package = mongoose.model<IPackage>('Package', PackageSchema);
