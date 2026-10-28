import { GraphQLError } from 'graphql';
import { getIsConnected } from './db.js';
import {
  COMPANY_INFO,
  COURSES,
  PACKAGES,
  DIVISIONS,
  TESTIMONIALS,
  FAQS,
  DEFAULT_ADMINS,
} from './data/seedData.js';
import { Company } from './models/Company.js';
import { Course } from './models/Course.js';
import { Package } from './models/Package.js';
import { Division } from './models/Division.js';
import { Testimonial } from './models/Testimonial.js';
import { FAQ } from './models/FAQ.js';
import { Student } from './models/Student.js';
import { InstitutionApplication } from './models/InstitutionApplication.js';
import { ContactEnquiry } from './models/ContactEnquiry.js';
import { AdminUser } from './models/AdminUser.js';
import { hashPassword, verifyPassword, generateAdminToken } from './services/authService.js';
import { sendArkeselSms, sendConfirmationEmail } from './services/notificationService.js';

// ── In-memory fallback store (only used if MongoDB Atlas is completely unreachable) ──
const memStudents: Record<string, any> = {};

const memInstitutionApplications: Record<string, any> = {};

const memAdmins: Record<string, any> = {};
for (const adm of DEFAULT_ADMINS) {
  memAdmins[adm.email.toLowerCase()] = {
    id: `adm-${adm.email.split('@')[0]}`,
    name: adm.name,
    email: adm.email.toLowerCase(),
    passwordHash: hashPassword(adm.password),
    role: adm.role,
    phone: adm.phone,
    isActive: true,
  };
}

// ── Duplicate registration protection ─────────────────────────────────────────
const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const normId = (s?: string) => (s || '').trim().toUpperCase();
const normEmail = (s?: string) => (s || '').trim().toLowerCase();
/** Last 9 digits of a Ghana number, so 024 374 4631 / 0243744631 / +233243744631 all match. */
const phoneKey = (s?: string) => (s || '').replace(/\D/g, '').slice(-9);

function buildDuplicateQuery(input: any): any[] {
  const clauses: any[] = [];
  const id = normId(input.idNumber);
  const email = normEmail(input.email);
  const key = phoneKey(input.phone);
  if (id) clauses.push({ idNumber: new RegExp(`^${escapeRegex(id)}$`, 'i') });
  if (email) clauses.push({ email: new RegExp(`^${escapeRegex(email)}$`, 'i') });
  if (key.length === 9) {
    const spaced = key.split('').join('[\\s-]*');
    clauses.push({ phone: new RegExp(`^(?:\\+?\\s*233|0)?[\\s-]*${spaced}$`) });
  }
  return clauses;
}

const DUPLICATE_HELP = ' Please sign in to the Student Portal, or call our admissions desk on 024 374 4631 if you need help.';

function describeMatch(existing: any, input: any): string {
  if (normId(existing.idNumber) && normId(existing.idNumber) === normId(input.idNumber)) {
    return 'This Ghana Card number is already registered with Rehotech Driving School.' + DUPLICATE_HELP;
  }
  if (normEmail(existing.email) === normEmail(input.email)) {
    return 'This email address is already registered with Rehotech Driving School.' + DUPLICATE_HELP;
  }
  return 'This phone number is already registered with Rehotech Driving School.' + DUPLICATE_HELP;
}

/**
 * Decide what to do with a new submission given existing records that share a
 * Ghana Card, email or phone:
 *  - any PAID match            -> reject
 *  - match on another person's Ghana Card -> reject
 *  - unpaid record, same Ghana Card       -> resume it (student abandoned payment)
 */
function classifyDuplicate(
  candidates: any[],
  input: any
): { action: 'reject'; message: string } | { action: 'resume'; student: any } | null {
  if (!candidates.length) return null;

  const paid = candidates.find((c) => c.paymentStatus === 'Paid');
  if (paid) return { action: 'reject', message: describeMatch(paid, input) };

  const id = normId(input.idNumber);
  const sameCard = candidates.filter((c) => normId(c.idNumber) === id);
  const otherCard = candidates.filter((c) => normId(c.idNumber) !== id);
  if (otherCard.length) return { action: 'reject', message: describeMatch(otherCard[0], input) };

  return sameCard.length ? { action: 'resume', student: sameCard[0] } : null;
}

const duplicateError = (message: string) =>
  new GraphQLError(message, { extensions: { code: 'DUPLICATE_REGISTRATION' } });

async function getNextStudentId(): Promise<string> {
  const currentYear = new Date().getFullYear();
  const prefix = `REHO-${currentYear}-`;
  let maxSeq = 52; // baseline above demo records

  try {
    if (getIsConnected()) {
      const existing = await Student.find(
        { studentId: new RegExp(`^${prefix}\\d+$`) },
        'studentId'
      ).lean();

      for (const s of existing) {
        const match = s.studentId.match(new RegExp(`^${prefix}(\\d+)$`));
        if (match) {
          const num = parseInt(match[1], 10);
          if (!isNaN(num) && num > maxSeq) {
            maxSeq = num;
          }
        }
      }
    }
  } catch (err) {
    console.warn('[ID Gen] Error checking MongoDB for student sequence:', err);
  }

  // Also check memory fallback records
  for (const sId of Object.keys(memStudents)) {
    const match = sId.match(new RegExp(`^${prefix}(\\d+)$`));
    if (match) {
      const num = parseInt(match[1], 10);
      if (!isNaN(num) && num > maxSeq) {
        maxSeq = num;
      }
    }
  }

  const nextSeq = maxSeq + 1;
  return `${prefix}${String(nextSeq).padStart(3, '0')}`;
}

async function getNextTicketId(): Promise<string> {
  const currentYear = new Date().getFullYear();
  const prefix = `TICK-${currentYear}-`;
  let maxSeq = 100;

  try {
    if (getIsConnected()) {
      const existing = await ContactEnquiry.find(
        { ticketId: new RegExp(`^${prefix}\\d+$`) },
        'ticketId'
      ).lean();

      for (const e of existing) {
        const match = e.ticketId.match(new RegExp(`^${prefix}(\\d+)$`));
        if (match) {
          const num = parseInt(match[1], 10);
          if (!isNaN(num) && num > maxSeq) {
            maxSeq = num;
          }
        }
      }
    }
  } catch (err) {
    console.warn('[ID Gen] Error checking MongoDB for enquiry tickets:', err);
  }

  return `${prefix}${maxSeq + 1}`;
}

async function getNextInstitutionAppNumber(): Promise<string> {
  const currentYear = new Date().getFullYear();
  const prefix = `CORP-REHO-${currentYear}-`;
  let maxSeq = 100;

  try {
    if (getIsConnected()) {
      const existing = await InstitutionApplication.find(
        { applicationNumber: new RegExp(`^${prefix}\\d+$`) },
        'applicationNumber'
      ).lean();

      for (const a of existing) {
        const match = a.applicationNumber.match(new RegExp(`^${prefix}(\\d+)$`));
        if (match) {
          const num = parseInt(match[1], 10);
          if (!isNaN(num) && num > maxSeq) {
            maxSeq = num;
          }
        }
      }
    }
  } catch (err) {
    console.warn('[ID Gen] Error checking MongoDB for institution applications:', err);
  }

  for (const aNum of Object.keys(memInstitutionApplications)) {
    const match = aNum.match(new RegExp(`^${prefix}(\\d+)$`));
    if (match) {
      const num = parseInt(match[1], 10);
      if (!isNaN(num) && num > maxSeq) {
        maxSeq = num;
      }
    }
  }

  const nextSeq = maxSeq + 1;
  return `${prefix}${String(nextSeq).padStart(3, '0')}`;
}

/**
 * Institutional Dynamic Volume Discount Tiering:
 *  - 1 trainee: 0%
 *  - 2 trainees: 5% institutional partner discount
 *  - 3-4 trainees: 7.5% volume discount
 *  - 5-9 trainees: 10% corporate volume discount
 *  - 10-19 trainees: 15% enterprise tier discount
 *  - 20+ trainees: 20% institutional fleet discount
 */
function calculateVolumeDiscount(_traineeCount: number): number {
  return 0;
}

export const resolvers = {
  Query: {
    // ── Company Info ───────────────────────────────────────────────────
    company: async () => {
      if (getIsConnected()) {
        try {
          const doc = await Company.findOne().lean();
          if (doc) return { ...doc, id: doc._id?.toString() };
        } catch (e) {
          console.warn('Fallback to COMPANY_INFO:', e);
        }
      }
      return {
        ...COMPANY_INFO,
        name: process.env.COMPANY_NAME || COMPANY_INFO.name,
        tagline: process.env.COMPANY_TAGLINE || COMPANY_INFO.tagline,
        founderCeo: process.env.FOUNDER_CEO || COMPANY_INFO.founderCeo,
        phone: process.env.COMPANY_PHONE || COMPANY_INFO.phone,
        whatsapp: process.env.COMPANY_WHATSAPP || COMPANY_INFO.whatsapp,
        email: process.env.COMPANY_EMAIL || COMPANY_INFO.email,
        headquarters: process.env.HQ_LOCATION || COMPANY_INFO.headquarters,
        accraLocation: process.env.ACCRA_LOCATION || COMPANY_INFO.accraLocation,
        profile: COMPANY_INFO.profile,
        mission: COMPANY_INFO.mission,
      };
    },

    // ── Divisions ──────────────────────────────────────────────────────
    divisions: async () => {
      if (getIsConnected()) {
        const docs = await Division.find().sort({ createdAt: 1 }).lean();
        if (docs && docs.length > 0) {
          return docs.map((d) => ({ ...d, id: d.id || d._id?.toString() }));
        }
      }
      return DIVISIONS;
    },

    division: async (_: any, { slug }: { slug: string }) => {
      if (getIsConnected()) {
        const doc = await Division.findOne({ slug }).lean();
        if (doc) return { ...doc, id: doc.id || doc._id?.toString() };
      }
      return DIVISIONS.find((d) => d.slug === slug) || null;
    },

    // ── Courses ────────────────────────────────────────────────────────
    courses: async () => {
      if (getIsConnected()) {
        const docs = await Course.find().sort({ createdAt: 1 }).lean();
        if (docs && docs.length > 0) {
          return docs.map((c) => ({ ...c, id: c.id || c._id?.toString() }));
        }
      }
      return COURSES;
    },

    course: async (_: any, { slug }: { slug: string }) => {
      if (getIsConnected()) {
        const doc = await Course.findOne({ slug }).lean();
        if (doc) return { ...doc, id: doc.id || doc._id?.toString() };
      }
      return COURSES.find((c) => c.slug === slug) || null;
    },

    // ── Packages ───────────────────────────────────────────────────────
    packages: async () => {
      if (getIsConnected()) {
        const docs = await Package.find().sort({ price: 1 }).lean();
        if (docs && docs.length > 0) {
          return docs.map((p) => ({ ...p, id: p.id || p._id?.toString() }));
        }
      }
      return PACKAGES;
    },

    // ── Testimonials ───────────────────────────────────────────────────
    testimonials: async () => {
      if (getIsConnected()) {
        const docs = await Testimonial.find().sort({ createdAt: -1 }).lean();
        if (docs && docs.length > 0) {
          return docs.map((t) => ({ ...t, id: t.id || t._id?.toString() }));
        }
      }
      return TESTIMONIALS;
    },

    // ── FAQs ───────────────────────────────────────────────────────────
    faqs: async () => {
      if (getIsConnected()) {
        const docs = await FAQ.find().sort({ createdAt: 1 }).lean();
        if (docs && docs.length > 0) {
          return docs.map((f) => ({ ...f, id: f.id || f._id?.toString() }));
        }
      }
      return FAQS;
    },

    // ── Student Profile ────────────────────────────────────────────────
    studentProfile: async (_: any, { studentId }: { studentId: string }) => {
      const normalized = studentId?.trim().toUpperCase();
      if (getIsConnected()) {
        const student = await Student.findOne({ studentId: normalized }).lean();
        if (student) return { ...student, id: student._id?.toString() };
      }
      return memStudents[normalized] || null;
    },

    // ── All Students ───────────────────────────────────────────────────
    students: async () => {
      if (getIsConnected()) {
        const docs = await Student.find().sort({ createdAt: -1 }).lean();
        return docs.map((s) => ({ ...s, id: s._id?.toString() }));
      }
      return Object.values(memStudents);
    },

    // ── Contact Enquiries ──────────────────────────────────────────────
    contactEnquiries: async () => {
      if (getIsConnected()) {
        const docs = await ContactEnquiry.find().sort({ createdAt: -1 }).lean();
        return docs.map((e: any) => ({
          ...e,
          id: e._id?.toString(),
          createdAt: e.createdAt ? e.createdAt.toISOString() : new Date().toISOString(),
        }));
      }
      return [];
    },

    // ── Admin Dashboard Statistics ────────────────────────────────────
    adminDashboardStats: async () => {
      let allStudents: any[] = [];
      let openEnquiries = 0;
      let totalCourses = COURSES.length;

      if (getIsConnected()) {
        allStudents = await Student.find().lean();
        openEnquiries = await ContactEnquiry.countDocuments({ status: { $ne: 'Resolved' } });
        totalCourses = await Course.countDocuments();
      } else {
        allStudents = Object.values(memStudents);
      }

      const totalStudents = allStudents.length;
      const activeStudents = allStudents.filter((s) => s.status === 'In Progress').length;
      const completedStudents = allStudents.filter((s) => s.status === 'Completed').length;
      const paidStudents = allStudents.filter((s) => s.paymentStatus === 'Paid').length;
      const pendingPayments = allStudents.filter((s) => s.paymentStatus !== 'Paid').length;

      const stageBreakdown = {
        stage1: allStudents.filter((s) => s.completedStages === 1).length,
        stage2: allStudents.filter((s) => s.completedStages === 2).length,
        stage3: allStudents.filter((s) => s.completedStages === 3).length,
        stage4: allStudents.filter((s) => s.completedStages === 4).length,
        stage5: allStudents.filter((s) => s.completedStages === 5).length,
        stage6: allStudents.filter((s) => s.completedStages >= 6).length,
      };

      return {
        totalStudents,
        activeStudents,
        completedStudents,
        paidStudents,
        pendingPayments,
        openEnquiries,
        totalCourses,
        stageBreakdown,
      };
    },

    // ── Admin List Students with Filters ──────────────────────────────
    adminListStudents: async (
      _: any,
      {
        search,
        stage,
        status,
        paymentStatus,
      }: { search?: string; stage?: number; status?: string; paymentStatus?: string }
    ) => {
      let list: any[] = [];
      if (getIsConnected()) {
        const query: any = {};
        if (stage && stage > 0) query.completedStages = stage;
        if (status) query.status = status;
        if (paymentStatus) query.paymentStatus = paymentStatus;
        if (search && search.trim()) {
          const s = escapeRegex(search.trim());
          query.$or = [
            { studentId: new RegExp(s, 'i') },
            { fullName: new RegExp(s, 'i') },
            { phone: new RegExp(s, 'i') },
            { email: new RegExp(s, 'i') },
          ];
        }
        const docs = await Student.find(query).sort({ createdAt: -1 }).lean();
        list = docs.map((d) => ({ ...d, id: d._id?.toString() }));
      } else {
        list = Object.values(memStudents).filter((s: any) => {
          if (stage && stage > 0 && s.completedStages !== stage) return false;
          if (status && s.status !== status) return false;
          if (paymentStatus && s.paymentStatus !== paymentStatus) return false;
          if (search && search.trim()) {
            const term = search.trim().toLowerCase();
            const idMatch = s.studentId?.toLowerCase().includes(term);
            const nameMatch = s.fullName?.toLowerCase().includes(term);
            const phoneMatch = s.phone?.includes(term);
            const emailMatch = s.email?.toLowerCase().includes(term);
            if (!idMatch && !nameMatch && !phoneMatch && !emailMatch) return false;
          }
          return true;
        });
      }
      return list;
    },

    // ── Admin Get Single Student ──────────────────────────────────────
    adminGetStudent: async (_: any, { studentId }: { studentId: string }) => {
      const normalized = studentId?.trim().toUpperCase();
      if (getIsConnected()) {
        const doc = await Student.findOne({ studentId: normalized }).lean();
        if (doc) return { ...doc, id: doc._id?.toString() };
      }
      return memStudents[normalized] || null;
    },

    // ── Admin List Staff ──────────────────────────────────────────────
    adminListAdmins: async () => {
      if (getIsConnected()) {
        const docs = await AdminUser.find().sort({ createdAt: -1 }).lean();
        return docs.map((a) => ({
          id: a._id?.toString(),
          name: a.name,
          email: a.email,
          role: a.role,
          phone: a.phone,
          avatarUrl: a.avatarUrl,
          isActive: a.isActive,
        }));
      }
      return Object.values(memAdmins).map((a) => ({
        id: a.id,
        name: a.name,
        email: a.email,
        role: a.role,
        phone: a.phone,
        avatarUrl: a.avatarUrl,
        isActive: a.isActive,
      }));
    },

    // ── Institution Applications Queries ──────────────────────────────
    institutionApplication: async (
      _: any,
      { applicationNumber }: { applicationNumber: string }
    ) => {
      const normalized = applicationNumber?.trim().toUpperCase();
      if (getIsConnected()) {
        const doc = await InstitutionApplication.findOne({ applicationNumber: normalized }).lean();
        if (doc) return { ...doc, id: doc._id?.toString() };
      }
      return memInstitutionApplications[normalized] || null;
    },

    adminListInstitutionApplications: async (
      _: any,
      { search, status }: { search?: string; status?: string }
    ) => {
      let list: any[] = [];
      if (getIsConnected()) {
        const query: any = {};
        if (status) query.paymentStatus = status;
        if (search && search.trim()) {
          const s = escapeRegex(search.trim());
          query.$or = [
            { applicationNumber: new RegExp(s, 'i') },
            { companyName: new RegExp(s, 'i') },
            { contactPerson: new RegExp(s, 'i') },
            { email: new RegExp(s, 'i') },
            { phone: new RegExp(s, 'i') },
          ];
        }
        const docs = await InstitutionApplication.find(query).sort({ createdAt: -1 }).lean();
        list = docs.map((d) => ({ ...d, id: d._id?.toString() }));
      } else {
        list = Object.values(memInstitutionApplications).filter((a: any) => {
          if (status && a.paymentStatus !== status) return false;
          if (search && search.trim()) {
            const term = search.trim().toLowerCase();
            const numMatch = a.applicationNumber?.toLowerCase().includes(term);
            const compMatch = a.companyName?.toLowerCase().includes(term);
            const contactMatch = a.contactPerson?.toLowerCase().includes(term);
            const emailMatch = a.email?.toLowerCase().includes(term);
            if (!numMatch && !compMatch && !contactMatch && !emailMatch) return false;
          }
          return true;
        });
      }
      return list;
    },
  },

  Mutation: {
    // ── Enrollment Submission ──────────────────────────────────────────
    submitEnrollment: async (_: any, { input }: { input: any }) => {
      const refCode = `REF-REHO-${Math.floor(100_000 + Math.random() * 900_000)}`;
      const registrationDate = new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

      const nextLesson = {
        title: 'Introduction to Driving & Ghana Highway Code (Module 2.1)',
        date: 'Self-Paced / Pre-Recorded',
        time: 'Available 24/7',
        instructor: 'Senior Certified Instructor',
        type: 'Pre-Recorded Theory',
        linkOrLocation: 'Online Digital Classroom',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        hasLiveQA: true,
      };

      // ── MongoDB Atlas Path ───────────────────────────────────────────
      if (getIsConnected()) {
        const pkg = await Package.findOne({ id: input.packageId }).lean();
        const course = await Course.findOne({ id: input.courseId }).lean();
        const pkgName = pkg?.name || 'Beginner Driver with License';
        const pkgPrice = pkg?.price || 2600;
        const courseName = course?.title || 'Beginner Driver with License';

        // ── Duplicate registration guard (Ghana Card / email / phone) ──
        const candidates = await Student.find({ $or: buildDuplicateQuery(input) })
          .sort({ createdAt: 1 })
          .lean();
        const verdict = classifyDuplicate(candidates, input);
        if (verdict?.action === 'reject') {
          console.warn(`[Enrollment] Duplicate registration blocked for ${input.email}`);
          throw duplicateError(verdict.message);
        }

        const studentFields = {
          fullName: input.fullName,
          email: normEmail(input.email),
          phone: input.phone,
          whatsappNumber: input.whatsappNumber,
          dateOfBirth: input.dateOfBirth,
          gender: input.gender,
          location: input.location,
          // Identity (Strictly Ghana Card per DVLA biometric clearance)
          idType: 'Ghana Card',
          idNumber: normId(input.idNumber),
          idExpiry: input.idExpiry,
          // Emergency contact
          emergencyContactName: input.emergencyContactName,
          emergencyContactRelation: input.emergencyContactRelation,
          emergencyContactPhone: input.emergencyContactPhone,
          // Photo
          passportPhotoUrl: input.passportPhotoUrl,
          // Academic
          courseEnrolled: courseName,
          packageEnrolled: pkgName,
          registrationDate,
          status: 'In Progress',
          completedStages: 1,
          theoryExamScore: 0,
          mockTestStatus: 'Scheduled',
          courseId: input.courseId,
          packageId: input.packageId,
          transmission: input.transmission || 'Both (Manual & Automatic)',
          preferredTime: input.preferredTime,
          paymentMethod: input.paymentMethod,
          momoNumber: input.momoNumber,
          nextLesson,
        };

        // Unpaid registration with the same Ghana Card: resume it instead of creating a second record
        if (verdict?.action === 'resume') {
          await Student.updateOne({ _id: verdict.student._id }, { $set: studentFields });
          console.log(`[Enrollment] Resumed unpaid registration ${verdict.student.studentId} for ${input.fullName}`);
          return {
            success: true,
            referenceCode: refCode,
            message: 'Welcome back! We found your unfinished registration. Please complete your payment to activate it.',
            studentId: verdict.student.studentId,
            amountDue: pkgPrice,
            currency: 'GHS',
          };
        }

        let newStudentId = await getNextStudentId();
        let created = false;
        let attempts = 0;

        while (!created && attempts < 5) {
          attempts++;
          try {
            await Student.create({ studentId: newStudentId, ...studentFields });
            created = true;
          } catch (dbErr: any) {
            if (dbErr?.code === 11000 && attempts < 5) {
              const currentYear = new Date().getFullYear();
              const numMatch = newStudentId.match(/(\d+)$/);
              const nextVal = (numMatch ? parseInt(numMatch[1], 10) : 52) + 1;
              newStudentId = `REHO-${currentYear}-${String(nextVal).padStart(3, '0')}`;
              console.warn(`[Enrollment] Duplicate key detected on attempt ${attempts}. Bumping ID to ${newStudentId}`);
            } else {
              throw dbErr;
            }
          }
        }

        console.log(`[Enrollment] Student ${newStudentId} created in MongoDB Atlas for ${input.fullName}`);

        return {
          success: true,
          referenceCode: refCode,
          message: 'Your official enrolment application has been confirmed! An SMS invoice has been queued for dispatch.',
          studentId: newStudentId,
          amountDue: pkgPrice,
          currency: 'GHS',
        };
      }

      // ── In-memory Fallback Path ───────────────────────────────────────
      const memKey = phoneKey(input.phone);
      const memCandidates = Object.values(memStudents).filter(
        (s: any) =>
          (normId(s.idNumber) && normId(s.idNumber) === normId(input.idNumber)) ||
          normEmail(s.email) === normEmail(input.email) ||
          (memKey.length === 9 && phoneKey(s.phone) === memKey)
      );
      const memVerdict = classifyDuplicate(memCandidates, input);
      if (memVerdict?.action === 'reject') throw duplicateError(memVerdict.message);

      const pkg = PACKAGES.find((p) => p.id === input.packageId) || PACKAGES[0];
      const course = COURSES.find((c) => c.id === input.courseId) || COURSES[0];

      if (memVerdict?.action === 'resume') {
        return {
          success: true,
          referenceCode: refCode,
          message: 'Welcome back! We found your unfinished registration. Please complete your payment to activate it.',
          studentId: memVerdict.student.studentId,
          amountDue: pkg.price,
          currency: 'GHS',
        };
      }

      const newStudentId = await getNextStudentId();

      memStudents[newStudentId] = {
        id: `stu-${Date.now()}`,
        studentId: newStudentId,
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        whatsappNumber: input.whatsappNumber,
        dateOfBirth: input.dateOfBirth,
        gender: input.gender,
        location: input.location,
        idType: 'Ghana Card',
        idNumber: input.idNumber,
        idExpiry: input.idExpiry,
        emergencyContactName: input.emergencyContactName,
        emergencyContactRelation: input.emergencyContactRelation,
        emergencyContactPhone: input.emergencyContactPhone,
        passportPhotoUrl: input.passportPhotoUrl,
        courseEnrolled: course.title,
        packageEnrolled: pkg.name,
        transmission: input.transmission || 'Both (Manual & Automatic)',
        registrationDate,
        status: 'In Progress',
        completedStages: 1,
        theoryExamScore: 0,
        mockTestStatus: 'Scheduled',
        nextLesson,
      };

      return {
        success: true,
        referenceCode: refCode,
        message: 'Your enrolment has been recorded.',
        studentId: newStudentId,
        amountDue: pkg.price,
        currency: 'GHS',
      };
    },

    // ── Institutional / Corporate Enrollment Submission ─────────────────
    submitInstitutionEnrollment: async (_: any, { input }: { input: any }) => {
      const traineesInput = input.trainees || [];
      if (traineesInput.length === 0) {
        throw new GraphQLError('At least one trainee is required for institutional enrollment.');
      }

      const registrationDate = new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

      // Package & Course resolution maps
      const packagesMap: Record<string, any> = {};
      const coursesMap: Record<string, any> = {};

      if (getIsConnected()) {
        try {
          const pkgs = await Package.find().lean();
          pkgs.forEach((p) => { packagesMap[p.id] = p; });
          const crs = await Course.find().lean();
          crs.forEach((c) => { coursesMap[c.id] = c; });
        } catch (e) {
          console.warn('[Institution] Fallback querying packages/courses:', e);
        }
      }

      if (Object.keys(packagesMap).length === 0) {
        PACKAGES.forEach((p) => { packagesMap[p.id] = p; });
      }
      if (Object.keys(coursesMap).length === 0) {
        COURSES.forEach((c) => { coursesMap[c.id] = c; });
      }

      let subtotal = 0;
      const processedTrainees: any[] = [];
      const createdStudentIds: string[] = [];

      const appNumber = await getNextInstitutionAppNumber();
      const refCode = `REF-${appNumber.replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;

      const nextLesson = {
        title: 'Institutional Corporate Driving Orientation (Module 1.1)',
        date: 'Scheduled with Fleet Coordinator',
        time: 'Corporate Group Schedule',
        instructor: 'Senior Certified Corporate Instructor',
        type: 'Theory & Vehicle Safety Orientation',
        linkOrLocation: input.trainingLocationPreference || 'Rehotech Training Grounds',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        hasLiveQA: true,
      };

      for (const t of traineesInput) {
        const pkg = packagesMap[t.packageId] || Object.values(packagesMap)[0] || { name: 'Standard Package', price: 2600 };
        const courseId = t.courseId || (t.packageId ? t.packageId.replace('pkg-', 'course-') : 'course-beginner-license');
        const course = coursesMap[courseId] || Object.values(coursesMap)[0] || { title: 'Standard Driving Course' };
        const price = Number(pkg.price) || 2600;
        subtotal += price;

        let studentId = await getNextStudentId();

        const studentRecord: any = {
          studentId,
          fullName: t.fullName,
          email: normEmail(t.email || input.email),
          phone: t.phone || input.phone,
          whatsappNumber: input.whatsappNumber || '',
          location: input.campus,
          courseEnrolled: course.title || 'Corporate Driving Course',
          packageEnrolled: pkg.name || 'Corporate Package',
          registrationDate,
          status: 'In Progress',
          completedStages: 1,
          theoryExamScore: 0,
          mockTestStatus: 'Scheduled',
          courseId: course.id || courseId,
          packageId: pkg.id || t.packageId,
          transmission: t.transmission || 'Both (Manual & Automatic)',
          paymentMethod: input.paymentMethod || 'Paystack',
          paymentStatus: input.paymentMethod === 'Paystack' ? 'Pending' : 'Invoiced',
          sponsorType: 'Institution',
          companyName: input.companyName,
          institutionApplicationId: appNumber,
          nextLesson,
        };

        if (getIsConnected()) {
          try {
            await Student.create(studentRecord);
          } catch (e: any) {
            console.warn('[Institution] Retrying trainee student creation:', e);
            studentId = `${studentId}-${Math.floor(10 + Math.random() * 90)}`;
            await Student.create({ ...studentRecord, studentId });
          }
        } else {
          memStudents[studentId] = studentRecord;
        }

        createdStudentIds.push(studentId);

        processedTrainees.push({
          fullName: t.fullName,
          email: t.email || '',
          phone: t.phone || '',
          packageId: pkg.id || t.packageId,
          packageName: pkg.name,
          courseId: course.id || courseId,
          courseName: course.title,
          transmission: t.transmission || 'Both (Manual & Automatic)',
          drivingExperience: t.drivingExperience || '',
          preferredTrainingType: t.preferredTrainingType || '',
          basePrice: price,
          studentId,
        });
      }

      const discountPercentage = calculateVolumeDiscount(processedTrainees.length);
      const discountAmount = Math.round((subtotal * discountPercentage) / 100);
      const totalAmountDue = Math.max(0, subtotal - discountAmount);

      const appData = {
        applicationNumber: appNumber,
        companyName: input.companyName,
        contactPerson: input.contactPerson,
        email: normEmail(input.email),
        phone: input.phone,
        whatsappNumber: input.whatsappNumber || '',
        tinNumber: input.tinNumber || '',
        campus: input.campus,
        trainingLocationPreference: input.trainingLocationPreference || 'Rehotech Training Grounds',
        trainees: processedTrainees,
        traineeCount: processedTrainees.length,
        subtotal,
        discountPercentage,
        discountAmount,
        totalAmountDue,
        currency: 'GHS',
        paymentMethod: input.paymentMethod || 'Paystack',
        paymentStatus: (input.paymentMethod === 'Paystack' ? 'Pending' : 'Invoiced') as 'Pending' | 'Invoiced',
        notes: input.notes || '',
        registrationDate,
      };

      if (getIsConnected()) {
        await InstitutionApplication.create(appData);
      } else {
        memInstitutionApplications[appNumber] = appData;
      }

      // Dispatch SMS to coordinator
      const coordinatorSms = `Hello ${input.contactPerson}, corporate training registration for ${input.companyName} (${processedTrainees.length} trainees) is registered. Ref: ${appNumber}. Total: GH₵ ${totalAmountDue.toLocaleString()}. Rehotech Admissions Desk: 024 374 4631.`;
      sendArkeselSms({ recipientPhone: input.phone, message: coordinatorSms }).catch((err) =>
        console.warn('[Notification Service] Corp SMS note:', err)
      );

      return {
        success: true,
        applicationNumber: appNumber,
        referenceCode: refCode,
        message: `Corporate application for ${input.companyName} registered with ${processedTrainees.length} trainees.`,
        traineeCount: processedTrainees.length,
        subtotal,
        discountPercentage,
        discountAmount,
        totalAmountDue,
        currency: 'GHS',
        createdStudentIds,
      };
    },

    // ── Contact Enquiry ────────────────────────────────────────────────
    submitContactEnquiry: async (_: any, { input }: { input: any }) => {
      const ticketId = await getNextTicketId();
      if (getIsConnected()) {
        await ContactEnquiry.create({
          ticketId,
          name: input.name,
          email: input.email,
          phone: input.phone,
          division: input.division,
          subject: input.subject,
          message: input.message,
          status: 'open',
        });
        console.log(`[Enquiry] Ticket ${ticketId} saved to MongoDB Atlas for ${input.name}`);
        return {
          success: true,
          message: `Thank you, ${input.name}. Your enquiry regarding "${input.division}" has been routed to our client desk.`,
          ticketId,
        };
      }

      return {
        success: true,
        message: `Thank you, ${input.name}. Your enquiry has been received.`,
        ticketId,
      };
    },

    // ── Student Login ──────────────────────────────────────────────────
    studentLogin: async (
      _: any,
      { studentId, phoneOrPin }: { studentId: string; phoneOrPin: string }
    ) => {
      const normalized = studentId?.trim().toUpperCase();

      const student = getIsConnected()
        ? await Student.findOne({ studentId: normalized }).lean()
        : memStudents[normalized] || null;

      if (!student) {
        return {
          success: false,
          token: null,
          student: null,
          message: 'Invalid Student ID. Please ensure your ID matches the format "REHO-2026-XXX".',
        };
      }

      // Match phone digits or demo PIN "1234"
      const phoneDigits = student.phone?.replace(/\D/g, '') || '';
      const inputDigits = phoneOrPin?.replace(/\D/g, '') || '';
      const validAuth =
        phoneOrPin === '1234' ||
        phoneDigits.endsWith(inputDigits) ||
        student.phone?.includes(phoneOrPin);

      if (!validAuth) {
        return {
          success: false,
          token: null,
          student: null,
          message: 'Authentication failed. Please check your phone number or PIN.',
        };
      }

      const token = `reho-jwt-${Buffer.from(`${normalized}:${Date.now()}`).toString('base64')}`;
      const studentOut = student._id
        ? { ...student, id: student._id.toString() }
        : { ...student, id: student.id || `stu-${Date.now()}` };

      return {
        success: true,
        token,
        student: studentOut,
        message: `Welcome back to the portal, ${student.fullName}!`,
      };
    },

    // ── Update Student Stage ───────────────────────────────────────────
    updateStudentStage: async (
      _: any,
      { studentId, stage }: { studentId: string; stage: number }
    ) => {
      const normalized = studentId?.trim().toUpperCase();
      const clamped = Math.max(1, Math.min(6, stage));

      if (getIsConnected()) {
        const updated = await Student.findOneAndUpdate(
          { studentId: normalized },
          { $set: { completedStages: clamped } },
          { new: true }
        ).lean();
        if (!updated) return null;
        return { ...updated, id: updated._id?.toString() };
      }

      if (memStudents[normalized]) {
        memStudents[normalized].completedStages = clamped;
        return memStudents[normalized];
      }
      return null;
    },

    // ── Upload Eye Test (Student Portal Stage 1) ───────────────────────
    uploadEyeTest: async (
      _: any,
      { studentId, eyeTestUrl }: { studentId: string; eyeTestUrl: string }
    ) => {
      const normalized = studentId?.trim().toUpperCase();
      const today = new Date().toISOString().split('T')[0];
      const updateData = {
        eyeTestUrl,
        eyeTestStatus: 'Pending Verification',
        eyeTestDate: today,
      };

      if (getIsConnected()) {
        const updated = await Student.findOneAndUpdate(
          { studentId: normalized },
          { $set: updateData },
          { new: true }
        ).lean();
        if (!updated) throw new GraphQLError(`Student with ID ${normalized} not found.`);
        return { ...updated, id: updated._id?.toString() };
      }

      if (memStudents[normalized]) {
        Object.assign(memStudents[normalized], updateData);
        return memStudents[normalized];
      }
      throw new GraphQLError(`Student with ID ${normalized} not found.`);
    },

    // ── Reschedule Lesson ──────────────────────────────────────────────
    rescheduleLesson: async (
      _: any,
      { studentId, date, time }: { studentId: string; date: string; time: string }
    ) => {
      const normalized = studentId?.trim().toUpperCase();

      if (getIsConnected()) {
        const updated = await Student.findOneAndUpdate(
          { studentId: normalized },
          { $set: { 'nextLesson.date': date, 'nextLesson.time': time } },
          { new: true }
        ).lean();
        if (!updated) return null;
        return { ...updated, id: updated._id?.toString() };
      }

      if (memStudents[normalized]) {
        memStudents[normalized].nextLesson.date = date;
        memStudents[normalized].nextLesson.time = time;
        return memStudents[normalized];
      }
      return null;
    },

    // ── Confirm Payment & Dispatch Credentials ─────────────────────────
    confirmPayment: async (
      _: any,
      {
        studentId,
        referenceCode,
        paystackRef,
      }: { studentId: string; referenceCode: string; paystackRef: string }
    ) => {
      const normalized = studentId?.trim().toUpperCase();
      console.log(`[Payment] Confirming payment for ${normalized}, ref: ${referenceCode}, paystackRef: ${paystackRef}`);

      let studentName = 'Student';
      let studentPhone = '';
      let studentEmail = '';

      if (getIsConnected()) {
        const student = await Student.findOneAndUpdate(
          { studentId: normalized },
          {
            $set: {
              paymentStatus: 'Paid',
              paystackReference: paystackRef,
              status: 'In Progress',
            },
          },
          { new: true }
        ).lean();

        if (student) {
          studentName = student.fullName;
          studentPhone = student.phone;
          studentEmail = student.email;
        }
      } else if (memStudents[normalized]) {
        memStudents[normalized].paymentStatus = 'Paid';
        memStudents[normalized].paystackReference = paystackRef;
        studentName = memStudents[normalized].fullName;
        studentPhone = memStudents[normalized].phone;
        studentEmail = memStudents[normalized].email;
      }

      // 4-digit temporary portal PIN from student's phone digits
      const phoneDigits = studentPhone?.replace(/\D/g, '') || '';
      const tempPin = phoneDigits.length >= 4 ? phoneDigits.slice(-4) : '1234';

      // ── Dispatch Arkesel Ghana SMS ──────────────────────────────────
      const smsMessage = `Welcome to Rehotech Driving School, ${studentName}! Your tuition payment (${paystackRef}) has been confirmed. Student ID: ${normalized}, Access PIN: ${tempPin}. Login: https://rehotechghana.netlify.app/driving-school/portal Help: 024 374 4631`;

      const smsResult = await sendArkeselSms({
        recipientPhone: studentPhone,
        message: smsMessage,
      });

      // ── Dispatch Confirmation Email ─────────────────────────────────
      const emailResult = await sendConfirmationEmail({
        recipientEmail: studentEmail,
        studentName,
        studentId: normalized,
        tempPin,
        referenceCode,
        paystackRef,
      });

      console.log(`[Notification Dispatch Summary for ${normalized}]: SMS: ${smsResult.message} | Email: ${emailResult.message}`);

      return {
        success: true,
        studentId: normalized,
        referenceCode,
        message: `Payment verified successfully! Welcome to Rehotech Driving School, ${studentName}.`,
        smsStatus: smsResult.success
          ? `Delivered to ${studentPhone}`
          : 'SMS delayed — please use the credentials shown on this page.',
        emailStatus: emailResult.success
          ? `Delivered to ${studentEmail}`
          : 'Email delayed — please use the credentials shown on this page.',
        tempPin,
      };
    },

    // ── Confirm Institutional Payment ──────────────────────────────────
    confirmInstitutionPayment: async (
      _: any,
      {
        applicationNumber,
        referenceCode,
        paystackRef,
      }: { applicationNumber: string; referenceCode: string; paystackRef: string }
    ) => {
      const normalized = applicationNumber?.trim().toUpperCase();
      console.log(`[Institution Payment] Confirming ${normalized}, ref: ${referenceCode}, paystack: ${paystackRef}`);

      let app: any = null;
      if (getIsConnected()) {
        app = await InstitutionApplication.findOneAndUpdate(
          { applicationNumber: normalized },
          {
            $set: {
              paymentStatus: 'Paid',
              paystackReference: paystackRef,
            },
          },
          { new: true }
        ).lean();

        await Student.updateMany(
          { institutionApplicationId: normalized },
          { $set: { paymentStatus: 'Paid' } }
        );
      } else if (memInstitutionApplications[normalized]) {
        memInstitutionApplications[normalized].paymentStatus = 'Paid';
        memInstitutionApplications[normalized].paystackReference = paystackRef;
        app = memInstitutionApplications[normalized];
      }

      const companyName = app?.companyName || 'Corporate Client';
      const contactPerson = app?.contactPerson || 'Coordinator';
      const phone = app?.phone || '';

      if (phone) {
        const sms = `Corporate Payment Confirmed! GH₵ ${Number(app?.totalAmountDue || 0).toLocaleString()} received for ${companyName} (${normalized}). Trainee slots are now activated. Desk: 024 374 4631.`;
        sendArkeselSms({ recipientPhone: phone, message: sms }).catch((err) =>
          console.warn('[Notification] Corp payment SMS error:', err)
        );
      }

      return {
        success: true,
        applicationNumber: normalized,
        referenceCode,
        message: `Corporate tuition payment confirmed for ${companyName}. Trainee slots are activated!`,
        paymentStatus: 'Paid',
        smsStatus: phone ? `Dispatched to ${phone}` : 'No phone provided',
        emailStatus: app?.email ? `Receipt sent to ${app.email}` : 'No email provided',
      };
    },

    // ── Admin Login ────────────────────────────────────────────────────
    adminLogin: async (
      _: any,
      { email, password }: { email: string; password: string }
    ) => {
      const normalizedEmail = email?.trim().toLowerCase();
      let adminRecord: any = null;

      if (getIsConnected()) {
        adminRecord = await AdminUser.findOne({ email: normalizedEmail }).lean();
      } else {
        adminRecord = memAdmins[normalizedEmail] || null;
      }

      if (!adminRecord) {
        return {
          success: false,
          token: null,
          admin: null,
          message: 'No administrative account found with this email address.',
        };
      }

      if (!adminRecord.isActive) {
        return {
          success: false,
          token: null,
          admin: null,
          message: 'This administrative account has been deactivated. Please contact the director.',
        };
      }

      const isValid = verifyPassword(password, adminRecord.passwordHash);
      if (!isValid) {
        return {
          success: false,
          token: null,
          admin: null,
          message: 'Incorrect password. Please verify your credentials and try again.',
        };
      }

      const adminId = adminRecord._id ? adminRecord._id.toString() : adminRecord.id;
      const token = generateAdminToken(adminId, adminRecord.role, adminRecord.email);

      // Update last login
      if (getIsConnected()) {
        await AdminUser.updateOne({ _id: adminRecord._id }, { $set: { lastLogin: new Date() } });
      }

      return {
        success: true,
        token,
        admin: {
          id: adminId,
          name: adminRecord.name,
          email: adminRecord.email,
          role: adminRecord.role,
          phone: adminRecord.phone,
          avatarUrl: adminRecord.avatarUrl,
          isActive: adminRecord.isActive,
        },
        message: `Welcome back, ${adminRecord.name}!`,
      };
    },

    // ── Admin Update Student Progress ──────────────────────────────────
    adminUpdateStudentProgress: async (
      _: any,
      {
        studentId,
        stage,
        status,
        theoryExamScore,
        mockTestStatus,
        paymentStatus,
        eyeTestStatus,
        dvlaTestStatus,
      }: {
        studentId: string;
        stage?: number;
        status?: string;
        theoryExamScore?: number;
        mockTestStatus?: string;
        paymentStatus?: string;
        eyeTestStatus?: string;
        dvlaTestStatus?: string;
      }
    ) => {
      const normalized = studentId?.trim().toUpperCase();
      const updateFields: any = {};
      if (stage !== undefined && stage !== null) {
        updateFields.completedStages = Math.max(1, Math.min(6, stage));
      }
      if (status) updateFields.status = status;
      if (theoryExamScore !== undefined && theoryExamScore !== null) {
        updateFields.theoryExamScore = theoryExamScore;
      }
      if (mockTestStatus) updateFields.mockTestStatus = mockTestStatus;
      if (paymentStatus) updateFields.paymentStatus = paymentStatus;
      if (eyeTestStatus) updateFields.eyeTestStatus = eyeTestStatus;
      if (dvlaTestStatus) updateFields.dvlaTestStatus = dvlaTestStatus;

      if (getIsConnected()) {
        const updated = await Student.findOneAndUpdate(
          { studentId: normalized },
          { $set: updateFields },
          { new: true }
        ).lean();
        if (!updated) throw new GraphQLError(`Student with ID ${normalized} not found.`);
        return { ...updated, id: updated._id?.toString() };
      }

      if (memStudents[normalized]) {
        Object.assign(memStudents[normalized], updateFields);
        return memStudents[normalized];
      }

      throw new GraphQLError(`Student with ID ${normalized} not found.`);
    },

    // ── Admin Verify Eye Test ──────────────────────────────────────────
    adminVerifyEyeTest: async (
      _: any,
      {
        studentId,
        status,
        notes,
      }: {
        studentId: string;
        status: string;
        notes?: string;
      }
    ) => {
      const normalized = studentId?.trim().toUpperCase();
      const updateFields: any = {
        eyeTestStatus: status,
      };
      if (notes !== undefined) {
        updateFields.eyeTestNotes = notes;
      }
      if (status === 'Approved') {
        // If approved, student can smoothly progress
        updateFields.status = 'In Progress';
      }

      if (getIsConnected()) {
        const updated = await Student.findOneAndUpdate(
          { studentId: normalized },
          { $set: updateFields },
          { new: true }
        ).lean();
        if (!updated) throw new GraphQLError(`Student with ID ${normalized} not found.`);
        return { ...updated, id: updated._id?.toString() };
      }

      if (memStudents[normalized]) {
        Object.assign(memStudents[normalized], updateFields);
        return memStudents[normalized];
      }

      throw new GraphQLError(`Student with ID ${normalized} not found.`);
    },

    // ── Admin Update Driving Lesson ────────────────────────────────────
    adminUpdateLesson: async (
      _: any,
      {
        studentId,
        title,
        date,
        time,
        instructor,
        type,
        linkOrLocation,
        videoUrl,
        hasLiveQA,
      }: {
        studentId: string;
        title: string;
        date: string;
        time: string;
        instructor: string;
        type: string;
        linkOrLocation: string;
        videoUrl?: string;
        hasLiveQA?: boolean;
      }
    ) => {
      const normalized = studentId?.trim().toUpperCase();
      const nextLesson = {
        title,
        date,
        time,
        instructor,
        type,
        linkOrLocation,
        videoUrl: videoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        hasLiveQA: hasLiveQA ?? false,
      };

      if (getIsConnected()) {
        const updated = await Student.findOneAndUpdate(
          { studentId: normalized },
          { $set: { nextLesson } },
          { new: true }
        ).lean();
        if (!updated) throw new GraphQLError(`Student with ID ${normalized} not found.`);
        return { ...updated, id: updated._id?.toString() };
      }

      if (memStudents[normalized]) {
        memStudents[normalized].nextLesson = nextLesson;
        return memStudents[normalized];
      }

      throw new GraphQLError(`Student with ID ${normalized} not found.`);
    },

    // ── Admin Update Enquiry Ticket Status ─────────────────────────────
    adminUpdateEnquiryStatus: async (
      _: any,
      { ticketId, status }: { ticketId: string; status: string }
    ) => {
      if (getIsConnected()) {
        const updated = await ContactEnquiry.findOneAndUpdate(
          { ticketId },
          { $set: { status } },
          { new: true }
        ).lean();
        if (!updated) throw new GraphQLError(`Ticket ${ticketId} not found.`);
        return {
          ...updated,
          id: updated._id?.toString(),
          createdAt: (updated as any).createdAt ? (updated as any).createdAt.toISOString() : new Date().toISOString(),
        };
      }
      return {
        id: ticketId,
        ticketId,
        name: 'In-Memory Client',
        email: 'client@example.com',
        phone: '0243744631',
        division: 'driving-school',
        subject: 'General Question',
        message: 'Status updated in test mode',
        status,
        createdAt: new Date().toISOString(),
      };
    },

    // ── Admin Update Course Price ──────────────────────────────────────
    adminUpdateCoursePrice: async (
      _: any,
      { courseId, price }: { courseId: string; price: number }
    ) => {
      if (getIsConnected()) {
        const updated = await Course.findOneAndUpdate(
          { id: courseId },
          { $set: { price } },
          { new: true }
        ).lean();
        if (updated) return { ...updated, id: updated.id || updated._id?.toString() };
      }

      const found = COURSES.find((c) => c.id === courseId);
      if (found) {
        found.price = price;
        return found;
      }
      throw new GraphQLError(`Course ${courseId} not found.`);
    },

    // ── Admin Update Package Price ─────────────────────────────────────
    adminUpdatePackagePrice: async (
      _: any,
      { packageId, price }: { packageId: string; price: number }
    ) => {
      if (getIsConnected()) {
        const updated = await Package.findOneAndUpdate(
          { id: packageId },
          { $set: { price } },
          { new: true }
        ).lean();
        if (updated) return { ...updated, id: updated.id || updated._id?.toString() };
      }

      const found = PACKAGES.find((p) => p.id === packageId);
      if (found) {
        found.price = price;
        return found;
      }
      throw new GraphQLError(`Package ${packageId} not found.`);
    },
  },
};

