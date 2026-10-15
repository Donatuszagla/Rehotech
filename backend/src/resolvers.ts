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
import { Course } from './models/Course.js';
import { Package } from './models/Package.js';
import { Division } from './models/Division.js';
import { Testimonial } from './models/Testimonial.js';
import { FAQ } from './models/FAQ.js';
import { Student } from './models/Student.js';
import { ContactEnquiry } from './models/ContactEnquiry.js';

// ── In-memory fallback store (used when MongoDB is unavailable) ────────
const memStudents: Record<string, any> = {
  'REHO-2026-049': INITIAL_STUDENT,
};
let memEnquirySeq = 101;
let memRegistrationSeq = 50;

// ── Sequential counters (synced from DB on boot if connected) ──────────
let registrationSeq = 50;
let enquirySeq = 100;

// Boot counter sync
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
    company: () => ({
      ...COMPANY_INFO,
      name: process.env.COMPANY_NAME || COMPANY_INFO.name,
      tagline: process.env.COMPANY_TAGLINE || COMPANY_INFO.tagline,
      founderCeo: process.env.FOUNDER_CEO || COMPANY_INFO.founderCeo,
      phone: process.env.COMPANY_PHONE || COMPANY_INFO.phone,
      whatsapp: process.env.COMPANY_WHATSAPP || COMPANY_INFO.whatsapp,
      email: process.env.COMPANY_EMAIL || COMPANY_INFO.email,
      headquarters: process.env.HQ_LOCATION || COMPANY_INFO.headquarters,
      accraLocation: process.env.ACCRA_LOCATION || COMPANY_INFO.accraLocation,
    }),

    // ── Divisions ──────────────────────────────────────────────────────
    divisions: async () => {
      if (!getIsConnected()) return DIVISIONS;
      const docs = await Division.find().lean();
      return docs.map((d) => ({ ...d, id: d.id || d._id?.toString() }));
    },

    division: async (_: any, { slug }: { slug: string }) => {
      if (!getIsConnected()) return DIVISIONS.find((d) => d.slug === slug) || null;
      const doc = await Division.findOne({ slug }).lean();
      if (!doc) return null;
      return { ...doc, id: doc.id || doc._id?.toString() };
    },

    // ── Courses ────────────────────────────────────────────────────────
    courses: async () => {
      if (!getIsConnected()) return COURSES;
      const docs = await Course.find().lean();
      return docs.map((c) => ({ ...c, id: c.id || c._id?.toString() }));
    },

    course: async (_: any, { slug }: { slug: string }) => {
      if (!getIsConnected()) return COURSES.find((c) => c.slug === slug) || null;
      const doc = await Course.findOne({ slug }).lean();
      if (!doc) return null;
      return { ...doc, id: doc.id || doc._id?.toString() };
    },

    // ── Packages ───────────────────────────────────────────────────────
    packages: async () => {
      if (!getIsConnected()) return PACKAGES;
      const docs = await Package.find().lean();
      return docs.map((p) => ({ ...p, id: p.id || p._id?.toString() }));
    },

    // ── Testimonials ───────────────────────────────────────────────────
    testimonials: async () => {
      if (!getIsConnected()) return TESTIMONIALS;
      const docs = await Testimonial.find().lean();
      return docs.map((t) => ({ ...t, id: t.id || t._id?.toString() }));
    },

    // ── FAQs ───────────────────────────────────────────────────────────
    faqs: async () => {
      if (!getIsConnected()) return FAQS;
      const docs = await FAQ.find().lean();
      return docs.map((f) => ({ ...f, id: f.id || f._id?.toString() }));
    },

    // ── Student Profile ────────────────────────────────────────────────
    studentProfile: async (_: any, { studentId }: { studentId: string }) => {
      const normalized = studentId?.trim().toUpperCase();
      if (!getIsConnected()) return memStudents[normalized] || null;
      const student = await Student.findOne({ studentId: normalized }).lean();
      if (!student) return null;
      return { ...student, id: student._id?.toString() };
    },
  },

  Mutation: {
    // ── Enrollment Submission ──────────────────────────────────────────
    submitEnrollment: async (_: any, { input }: { input: any }) => {
      const refCode = `REF-REHO-${Math.floor(100_000 + Math.random() * 900_000)}`;
      const registrationDate = new Date().toLocaleDateString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric',
      });

      const nextLesson = {
        title: 'Orientation, Vehicle Controls & Highway Code',
        date: 'Upcoming Saturday',
        time: '09:00 AM – 11:00 AM',
        instructor: 'Assigned Senior Instructor',
        type: 'Theory (Zoom)',
        linkOrLocation: 'https://zoom.us/j/rehotech-theory-classroom',
      };

      // ── MongoDB path ─────────────────────────────────────────────────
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

        return {
          success: true,
          referenceCode: refCode,
          message: 'Your official enrolment application has been confirmed! An SMS invoice has been queued for dispatch.',
          studentId: newStudentId,
          amountDue: pkgPrice,
          currency: 'GHS',
        };
      }

      // ── In-memory fallback path ───────────────────────────────────────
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
        message: 'Your enrolment has been recorded. (Note: Running in offline mode — data is temporary)',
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
        console.log(`[Enquiry] Ticket ${ticketId} saved → Atlas`);
        return {
          success: true,
          message: `Thank you, ${input.name}. Your enquiry regarding "${input.division}" has been routed to our client desk.`,
          ticketId,
        };
      }

      // Fallback
      memEnquirySeq++;
      const ticketId = `TICK-2026-${memEnquirySeq}`;
      console.log(`[Enquiry] Ticket ${ticketId} logged (in-memory)`);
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

      // Auth: match last 4 digits of phone OR demo PIN "1234"
      const phoneLast4 = student.phone?.replace(/\s/g, '').slice(-4);
      const validAuth =
        phoneOrPin === phoneLast4 ||
        phoneOrPin === '1234' ||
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
  },
};
