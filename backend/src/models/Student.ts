import mongoose, { Schema, Document } from 'mongoose';

export interface INextLesson {
  title: string;
  date: string;
  time: string;
  instructor: string;
  type: string;
  linkOrLocation: string;
  videoUrl?: string;
  hasLiveQA?: boolean;
}

export interface IStudent extends Document {
  studentId: string;
  fullName: string;
  email: string;
  phone: string;
  whatsappNumber?: string;
  dateOfBirth?: string;
  gender?: string;
  location?: string;
  // Identity Document
  idType?: string;
  idNumber?: string;
  idExpiry?: string;
  // Emergency Contact
  emergencyContactName?: string;
  emergencyContactRelation?: string;
  emergencyContactPhone?: string;
  // Passport Photo
  passportPhotoUrl?: string;
  // Academic
  courseEnrolled: string;
  packageEnrolled: string;
  registrationDate: string;
  status: string;
  completedStages: number;
  theoryExamScore?: number;
  mockTestStatus?: string;
  nextLesson: INextLesson;
  // Course selection refs
  courseId?: string;
  packageId?: string;
  transmission?: string;
  preferredTime?: string;
  paymentMethod?: string;
  momoNumber?: string;
  // Payment tracking
  paymentStatus?: string;
  paystackReference?: string;
  // Sponsorship (Individual vs Institution)
  sponsorType?: 'Individual' | 'Institution';
  companyName?: string;
  institutionApplicationId?: string;
  // Eye Test Upload & Verification
  eyeTestUrl?: string;
  eyeTestStatus?: 'Not Uploaded' | 'Pending Verification' | 'Approved' | 'Rejected';
  eyeTestDate?: string;
  eyeTestNotes?: string;
  // Official DVLA Road Test Stage
  dvlaTestStatus?: string;
  dvlaTestDate?: string;
}

const NextLessonSchema = new Schema<INextLesson>(
  {
    title: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    instructor: { type: String, required: true },
    type: { type: String, required: true },
    linkOrLocation: { type: String, required: true },
    videoUrl: { type: String },
    hasLiveQA: { type: Boolean, default: false },
  },
  { _id: false }
);

const StudentSchema = new Schema<IStudent>(
  {
    studentId: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    whatsappNumber: { type: String },
    dateOfBirth: { type: String },
    gender: { type: String },
    location: { type: String },
    // Identity Document
    idType: { type: String, default: 'Ghana Card' },
    idNumber: { type: String },
    idExpiry: { type: String },
    // Emergency Contact
    emergencyContactName: { type: String },
    emergencyContactRelation: { type: String },
    emergencyContactPhone: { type: String },
    // Passport Photo
    passportPhotoUrl: { type: String },
    // Academic
    courseEnrolled: { type: String, required: true },
    packageEnrolled: { type: String, required: true },
    registrationDate: { type: String, required: true },
    status: {
      type: String,
      required: true,
      enum: ['Pending', 'In Progress', 'Completed', 'Suspended'],
      default: 'In Progress',
    },
    completedStages: { type: Number, default: 1 },
    theoryExamScore: { type: Number },
    mockTestStatus: { type: String },
    nextLesson: { type: NextLessonSchema, required: true },
    // Registration details
    courseId: { type: String },
    packageId: { type: String },
    transmission: { type: String, default: 'Both (Manual & Automatic)' },
    preferredTime: { type: String },
    paymentMethod: { type: String },
    momoNumber: { type: String },
    paymentStatus: { type: String, default: 'Pending' },
    paystackReference: { type: String },
    // Corporate / Institutional Sponsorship
    sponsorType: {
      type: String,
      enum: ['Individual', 'Institution'],
      default: 'Individual',
    },
    companyName: { type: String },
    institutionApplicationId: { type: String },
    // Eye Test Upload & Verification
    eyeTestUrl: { type: String },
    eyeTestStatus: {
      type: String,
      enum: ['Not Uploaded', 'Pending Verification', 'Approved', 'Rejected'],
      default: 'Not Uploaded',
    },
    eyeTestDate: { type: String },
    eyeTestNotes: { type: String },
    // Official DVLA Road Test Stage
    dvlaTestStatus: { type: String, default: 'Pending Clearance' },
    dvlaTestDate: { type: String },
  },
  { timestamps: true }
);

export const Student = mongoose.model<IStudent>('Student', StudentSchema);
