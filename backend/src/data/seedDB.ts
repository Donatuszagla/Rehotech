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
import {
  COMPANY_INFO,
  COURSES,
  PACKAGES,
  DIVISIONS,
  TESTIMONIALS,
  FAQS,
  INITIAL_STUDENT,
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
    const courseCount = await Course.countDocuments();
    if (courseCount === 0) {
      await Course.insertMany(COURSES);
      console.log(`  ✅ Seeded ${COURSES.length} courses`);
    } else {
      console.log(`  ⏭️  Courses already seeded (${courseCount} docs)`);
    }

    // ── Packages ──────────────────────────────────────────────────────
    const pkgCount = await Package.countDocuments();
    if (pkgCount === 0) {
      await Package.insertMany(PACKAGES);
      console.log(`  ✅ Seeded ${PACKAGES.length} packages`);
    } else {
      console.log(`  ⏭️  Packages already seeded (${pkgCount} docs)`);
    }

    // ── Testimonials ──────────────────────────────────────────────────
    const testCount = await Testimonial.countDocuments();
    if (testCount === 0) {
      await Testimonial.insertMany(TESTIMONIALS);
      console.log(`  ✅ Seeded ${TESTIMONIALS.length} testimonials`);
    } else {
      console.log(`  ⏭️  Testimonials already seeded (${testCount} docs)`);
    }

    // ── FAQs ──────────────────────────────────────────────────────────
    const faqCount = await FAQ.countDocuments();
    if (faqCount === 0) {
      await FAQ.insertMany(FAQS);
      console.log(`  ✅ Seeded ${FAQS.length} FAQs`);
    } else {
      console.log(`  ⏭️  FAQs already seeded (${faqCount} docs)`);
    }

    // ── Demo Student ──────────────────────────────────────────────────
    const demoExists = await Student.findOne({ studentId: INITIAL_STUDENT.studentId });
    if (!demoExists) {
      await Student.create(INITIAL_STUDENT);
      console.log(`  ✅ Seeded demo student: ${INITIAL_STUDENT.studentId}`);
    } else {
      console.log(`  ⏭️  Demo student already exists`);
    }

    console.log('🎉 MongoDB Atlas seed complete.\n');
  } catch (error) {
    console.error('❌ Seed error:', error);
    throw error;
  }
}
