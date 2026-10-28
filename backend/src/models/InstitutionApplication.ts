import mongoose, { Schema, Document } from 'mongoose';

export interface ITrainee {
  fullName: string;
  email?: string;
  phone?: string;
  packageId: string;
  packageName: string;
  courseId: string;
  courseName: string;
  transmission: string;
  drivingExperience?: string;
  preferredTrainingType?: string;
  basePrice: number;
  studentId?: string;
}

export interface IInstitutionApplication extends Document {
  applicationNumber: string; // e.g., CORP-REHO-2026-001
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  whatsappNumber?: string;
  tinNumber?: string;
  campus: string;
  trainingLocationPreference?: string;
  trainees: ITrainee[];
  traineeCount: number;
  subtotal: number;
  discountPercentage: number;
  discountAmount: number;
  totalAmountDue: number;
  currency: string;
  paymentMethod: string;
  paymentStatus: 'Pending' | 'Paid' | 'Invoiced' | 'Partially Paid';
  paystackReference?: string;
  notes?: string;
  registrationDate: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const TraineeSchema = new Schema<ITrainee>(
  {
    fullName: { type: String, required: true },
    email: { type: String },
    phone: { type: String },
    packageId: { type: String, required: true },
    packageName: { type: String, required: true },
    courseId: { type: String, required: true },
    courseName: { type: String, required: true },
    transmission: { type: String, default: 'Both (Manual & Automatic)' },
    drivingExperience: { type: String },
    preferredTrainingType: { type: String },
    basePrice: { type: Number, required: true },
    studentId: { type: String },
  },
  { _id: false }
);

const InstitutionApplicationSchema = new Schema<IInstitutionApplication>(
  {
    applicationNumber: { type: String, required: true, unique: true, index: true },
    companyName: { type: String, required: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    whatsappNumber: { type: String },
    tinNumber: { type: String },
    campus: { type: String, required: true },
    trainingLocationPreference: { type: String, default: 'Rehotech Training Grounds' },
    trainees: [TraineeSchema],
    traineeCount: { type: Number, required: true },
    subtotal: { type: Number, required: true },
    discountPercentage: { type: Number, required: true, default: 0 },
    discountAmount: { type: Number, required: true, default: 0 },
    totalAmountDue: { type: Number, required: true },
    currency: { type: String, default: 'GHS' },
    paymentMethod: { type: String, default: 'Paystack' },
    paymentStatus: {
      type: String,
      required: true,
      enum: ['Pending', 'Paid', 'Invoiced', 'Partially Paid'],
      default: 'Pending',
    },
    paystackReference: { type: String },
    notes: { type: String },
    registrationDate: { type: String, required: true },
  },
  { timestamps: true }
);

export const InstitutionApplication = mongoose.model<IInstitutionApplication>(
  'InstitutionApplication',
  InstitutionApplicationSchema
);
