import mongoose, { Schema, Document } from 'mongoose';

export interface IDivision extends Document {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  accentColor: string;
  iconName: string;
  status: string;
  features: string[];
}

const DivisionSchema = new Schema<IDivision>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    tagline: { type: String, required: true },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    accentColor: { type: String, required: true },
    iconName: { type: String, required: true },
    status: { type: String, required: true, enum: ['active', 'upcoming', 'inactive'], default: 'upcoming' },
    features: [{ type: String }],
  },
  { timestamps: true }
);

export const Division = mongoose.model<IDivision>('Division', DivisionSchema);
