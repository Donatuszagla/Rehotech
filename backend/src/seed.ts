import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { Company } from './models/Company.js';
import { Division } from './models/Division.js';
import { Course } from './models/Course.js';
import { Package } from './models/Package.js';
import { Testimonial } from './models/Testimonial.js';
import { FAQ } from './models/FAQ.js';
import { Student } from './models/Student.js';

import {
  COMPANY_INFO,
  DIVISIONS,
  COURSES,
  PACKAGES,
  TESTIMONIALS,
  FAQS,
  INITIAL_STUDENT,
} from './data/seedData.js';

const MONGODB_URI =
  process.env.MONGODB_URI ||
  'mongodb://rehotechghanaltd_db_user:7rn6Nse3JVzatJQf@ac-dqebyug-shard-00-00.lhin5zr.mongodb.net:27017,ac-dqebyug-shard-00-01.lhin5zr.mongodb.net:27017,ac-dqebyug-shard-00-02.lhin5zr.mongodb.net:27017/rehotechgh?ssl=true&authSource=admin&retryWrites=true&w=majority';

async function seedRemoteDatabase() {
  console.log('🚀 Connecting to MongoDB Atlas for remote database seeding...');
  console.log('   URI:', MONGODB_URI.replace(/:[^:]*@/, ':****@'));

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: process.env.MONGODB_DB_NAME || 'rehotechgh',
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
    });
    console.log(`✅ Connected to MongoDB Atlas host: ${mongoose.connection.host}`);

    // 1. Seed Company Info
    console.log('\n📦 Seeding Company Profile...');
    await Company.deleteMany({});
    const companyDoc = await Company.create(COMPANY_INFO);
    console.log(`   ✓ Seeded Company: "${companyDoc.name}"`);

    // 2. Seed Divisions
    console.log('\n📦 Seeding Corporate Divisions...');
    await Division.deleteMany({});
    const divisionDocs = await Division.insertMany(DIVISIONS);
    console.log(`   ✓ Seeded ${divisionDocs.length} Divisions:`);
    divisionDocs.forEach((d) => console.log(`     - [${d.id}] ${d.name} (${d.status})`));

    // 3. Seed Courses
    console.log('\n📦 Seeding Driving School Courses...');
    await Course.deleteMany({});
    const courseDocs = await Course.insertMany(COURSES);
    console.log(`   ✓ Seeded ${courseDocs.length} Courses:`);
    courseDocs.forEach((c) => console.log(`     - [${c.code}] ${c.title} (${c.duration})`));

    // 4. Seed Packages
    console.log('\n📦 Seeding Pricing Packages...');
    await Package.deleteMany({});
    const packageDocs = await Package.insertMany(PACKAGES);
    console.log(`   ✓ Seeded ${packageDocs.length} Packages:`);
    packageDocs.forEach((p) => console.log(`     - [${p.id}] ${p.name} — GH₵ ${p.price}`));

    // 5. Seed Testimonials
    console.log('\n📦 Seeding Student Testimonials...');
    await Testimonial.deleteMany({});
    const testimonialDocs = await Testimonial.insertMany(TESTIMONIALS);
    console.log(`   ✓ Seeded ${testimonialDocs.length} Testimonials`);

    // 6. Seed FAQs
    console.log('\n📦 Seeding FAQ Registry...');
    await FAQ.deleteMany({});
    const faqDocs = await FAQ.insertMany(FAQS);
    console.log(`   ✓ Seeded ${faqDocs.length} FAQ Items`);

    // 7. Seed Initial Verified Student
    console.log('\n📦 Seeding Initial Student Profile...');
    await Student.deleteMany({});
    const studentDoc = await Student.create({
      studentId: INITIAL_STUDENT.studentId,
      fullName: INITIAL_STUDENT.fullName,
      email: INITIAL_STUDENT.email,
      phone: INITIAL_STUDENT.phone,
      whatsappNumber: '233243744631',
      dateOfBirth: '1998-05-14',
      gender: 'Male',
      location: 'Accra (East Legon / UPSA)',
      idType: 'Ghana Card',
      idNumber: 'GHA-721839201-4',
      idExpiry: '2032-11-20',
      emergencyContactName: 'Mary Otoo',
      emergencyContactRelation: 'Spouse',
      emergencyContactPhone: '055 123 4567',
      passportPhotoUrl: '/images/license-success.jpg',
      courseEnrolled: INITIAL_STUDENT.courseEnrolled,
      packageEnrolled: INITIAL_STUDENT.packageEnrolled,
      registrationDate: INITIAL_STUDENT.registrationDate,
      status: INITIAL_STUDENT.status,
      completedStages: INITIAL_STUDENT.completedStages,
      theoryExamScore: INITIAL_STUDENT.theoryExamScore,
      mockTestStatus: INITIAL_STUDENT.mockTestStatus,
      nextLesson: INITIAL_STUDENT.nextLesson,
      courseId: 'course-new-full',
      packageId: 'pkg-executive',
      transmission: 'Automatic Transmission',
      preferredTime: 'Weekend Cohort (Saturdays & Sundays)',
      paymentMethod: 'MTN Mobile Money',
      momoNumber: '0243744631',
    });
    console.log(`   ✓ Seeded Verified Student: ${studentDoc.fullName} (ID: ${studentDoc.studentId})`);

    console.log('\n🎉 ALL COLLECTIONS SUCCESSFULLY SEEDED TO REMOTE MONGODB ATLAS!');
    await mongoose.connection.close();
    process.exit(0);
  } catch (err: any) {
    console.error('\n❌ SEEDING FAILED:', err.message || err);
    process.exit(1);
  }
}

seedRemoteDatabase();
