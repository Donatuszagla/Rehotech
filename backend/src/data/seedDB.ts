/**
 * seedDB.ts
 * Seeds all static reference data into MongoDB Atlas on first run.
 * Skips collections that already have documents (idempotent).
 */

import { Company } from '../models/Company.js';
import { Course } from '../models/Course.js';
import { Package } from '../models/Package.js';
import { Division } from '../models/Division.js';
import { Testimonial } from '../models/Testimonial.js';
import { FAQ } from '../models/FAQ.js';
import { Student } from '../models/Student.js';
import { AdminUser } from '../models/AdminUser.js';
import { hashPassword } from '../services/authService.js';
import {
  COMPANY_INFO,
  COURSES,
  PACKAGES,
  DIVISIONS,
  TESTIMONIALS,
  FAQS,
  INITIAL_STUDENT,
  DEFAULT_ADMINS,
} from './seedData.js';

export async function seedDatabase(): Promise<void> {
  try {
    console.log('🌱 Checking MongoDB Atlas seed state...');

    // ── Company ───────────────────────────────────────────────────────
    const compCount = await Company.countDocuments();
    if (compCount === 0) {
      await Company.create(COMPANY_INFO);
      console.log(`  ✅ Seeded company profile`);
    } else {
      console.log(`  ⏭️  Company profile already seeded`);
    }

    // ── Divisions ─────────────────────────────────────────────────────
    const divCount = await Division.countDocuments();
    if (divCount === 0) {
      await Division.insertMany(DIVISIONS);
      console.log(`  ✅ Seeded ${DIVISIONS.length} divisions`);
    } else {
      console.log(`  ⏭️  Divisions already seeded (${divCount} docs)`);
    }

    // ── Courses ───────────────────────────────────────────────────────
    await Course.deleteMany({});
    await Course.insertMany(COURSES);
    console.log(`  ✅ Synced ${COURSES.length} courses to MongoDB Atlas`);

    // ── Packages ──────────────────────────────────────────────────────
    await Package.deleteMany({});
    await Package.insertMany(PACKAGES);
    console.log(`  ✅ Synced ${PACKAGES.length} packages to MongoDB Atlas`);

    // ── Testimonials ──────────────────────────────────────────────────
    await Testimonial.deleteMany({});
    await Testimonial.insertMany(TESTIMONIALS);
    console.log(`  ✅ Synced ${TESTIMONIALS.length} testimonials`);

    // ── FAQs ──────────────────────────────────────────────────────────
    await FAQ.deleteMany({});
    await FAQ.insertMany(FAQS);
    console.log(`  ✅ Synced ${FAQS.length} FAQs to MongoDB Atlas`);

    // ── Demo Student ──────────────────────────────────────────────────
    const demoExists = await Student.findOne({ studentId: INITIAL_STUDENT.studentId });
    if (!demoExists) {
      await Student.create(INITIAL_STUDENT);
      console.log(`  ✅ Seeded demo student: ${INITIAL_STUDENT.studentId}`);
    } else {
      console.log(`  ⏭️  Demo student already exists`);
    }

    // ── Admin Staff & Instructors ──────────────────────────────────────
    for (const adm of DEFAULT_ADMINS) {
      const existingAdm = await AdminUser.findOne({ email: adm.email.toLowerCase() });
      if (!existingAdm) {
        await AdminUser.create({
          name: adm.name,
          email: adm.email.toLowerCase(),
          passwordHash: hashPassword(adm.password),
          role: adm.role,
          phone: adm.phone,
          isActive: true,
        });
        console.log(`  ✅ Seeded admin user: ${adm.email} (${adm.role})`);
      } else {
        console.log(`  ⏭️  Admin user already exists: ${adm.email}`);
      }
    }

    console.log('🎉 MongoDB Atlas seed complete.\n');
  } catch (error) {
    console.error('❌ Seed error:', error);
    throw error;
  }
}
