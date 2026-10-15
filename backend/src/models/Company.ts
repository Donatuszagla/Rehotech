import mongoose, { Schema, Document } from 'mongoose';

export interface ICompany extends Document {
  name: string;
  tagline: string;
  founderCeo: string;
  headquarters: string;
  accraLocation: string;
  phone: string;
  phoneIntl: string;
  whatsapp: string;
  email: string;
  profile?: string;
  mission?: string;
}

const CompanySchema = new Schema<ICompany>(
  {
    name: { type: String, required: true },
    tagline: { type: String, required: true },
    founderCeo: { type: String, required: true },
    headquarters: { type: String, required: true },
    accraLocation: { type: String, required: true },
    phone: { type: String, required: true },
    phoneIntl: { type: String, required: true },
    whatsapp: { type: String, required: true },
    email: { type: String, required: true },
    profile: { type: String },
    mission: { type: String },
  },
  { timestamps: true }
);

export const Company = mongoose.model<ICompany>('Company', CompanySchema);
