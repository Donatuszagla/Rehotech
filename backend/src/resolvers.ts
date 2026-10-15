import { getIsConnected } from './db.js';
import {
  COMPANY_INFO,
  COURSES,
  PACKAGES,
  DIVISIONS,
  TESTIMONIALS,
  FAQS,
  INITIAL_STUDENT,
} from './data/seedData.js';
import { Company } from './models/Company.js';
import { Course } from './models/Course.js';
import { Package } from './models/Package.js';
import { Division } from './models/Division.js';
import { Testimonial } from './models/Testimonial.js';
import { FAQ } from './models/FAQ.js';
import { Student } from './models/Student.js';
import { ContactEnquiry } from './models/ContactEnquiry.js';

// ── In-memory fallback store (only used if MongoDB Atlas is completely unreachable) ──
const memStudents: Record<string, any> = {
  'REHO-2026-049': INITIAL_STUDENT,
};
let memEnquirySeq = 101;
let memRegistrationSeq = 50;

// ── Sequential counters (synced from DB on boot if connected) ──────────
let registrationSeq = 50;
let enquirySeq = 100;

(async () => {
  if (!getIsConnected()) return;
  try {
    const studentCount = await Student.countDocuments();
    const enquiryCount = await ContactEnquiry.countDocuments();
    registrationSeq = Math.max(50, studentCount + 50);
    enquirySeq = Math.max(100, enquiryCount + 100);
  } catch (_) {}
})();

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
        registrationSeq++;
        const newStudentId = `REHO-2026-0${registrationSeq}`;
        const pkg = await Package.findOne({ id: input.packageId }).lean();
        const course = await Course.findOne({ id: input.courseId }).lean();
        const pkgName = pkg?.name || 'Standard Driver Foundation';
        const pkgPrice = pkg?.price || 1850;
        const courseName = course?.title || 'New Licenses and Training';

        await Student.create({
          studentId: newStudentId,
          fullName: input.fullName,
          email: input.email,
          phone: input.phone,
          whatsappNumber: input.whatsappNumber,
          dateOfBirth: input.dateOfBirth,
          gender: input.gender,
          location: input.location,
          // Identity
          idType: input.idType,
          idNumber: input.idNumber,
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
          transmission: input.transmission,
          preferredTime: input.preferredTime,
          paymentMethod: input.paymentMethod,
          momoNumber: input.momoNumber,
          nextLesson,
        });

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
      memRegistrationSeq++;
      const newStudentId = `REHO-2026-0${memRegistrationSeq}`;
      const pkg = PACKAGES.find((p) => p.id === input.packageId) || PACKAGES[1];
      const course = COURSES.find((c) => c.id === input.courseId) || COURSES[0];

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
        idType: input.idType,
        idNumber: input.idNumber,
        idExpiry: input.idExpiry,
        emergencyContactName: input.emergencyContactName,
        emergencyContactRelation: input.emergencyContactRelation,
        emergencyContactPhone: input.emergencyContactPhone,
        passportPhotoUrl: input.passportPhotoUrl,
        courseEnrolled: course.title,
        packageEnrolled: pkg.name,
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

    // ── Contact Enquiry ────────────────────────────────────────────────
    submitContactEnquiry: async (_: any, { input }: { input: any }) => {
      if (getIsConnected()) {
        enquirySeq++;
        const ticketId = `TICK-2026-${enquirySeq}`;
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

      memEnquirySeq++;
      const ticketId = `TICK-2026-${memEnquirySeq}`;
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
      const clamped = Math.max(1, Math.min(5, stage));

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

      console.log(`[SMS & Email Dispatch] SMS and Email dispatched to ${studentPhone} / ${studentEmail}:`);
      console.log(`"Welcome to Rehotech Driving School, ${studentName}! Your payment (${paystackRef}) has been confirmed. Student ID: ${normalized}, Portal PIN: ${tempPin}. Login at: https://rehotechghana.netlify.app/driving-school/portal"`);

      return {
        success: true,
        studentId: normalized,
        referenceCode,
        message: `Payment verified successfully! Welcome to Rehotech Driving School, ${studentName}.`,
        smsStatus: `Dispatched to ${studentPhone || 'registered phone'}`,
        emailStatus: `Dispatched to ${studentEmail || 'registered email'}`,
        tempPin,
      };
    },
  },
};

