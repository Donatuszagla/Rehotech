export interface Division {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  accentColor: string;
  iconName: string;
  status: 'active' | 'upcoming';
  features: string[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  slug: string;
  category: 'Beginner' | 'Advanced' | 'Specialized' | 'Commercial' | 'Executive';
  duration: string;
  theoryHours: string;
  practicalHours: string;
  price?: number;
  summary: string;
  description: string;
  curriculum: string[];
  prerequisites: string[];
  certification: string;
  isPopular?: boolean;
}

export interface PackageTier {
  id: string;
  name: string;
  badge?: string;
  price: number;
  period: string;
  description: string;
  inclusions: string[];
  exclusions?: string[];
  recommendedFor: string;
  isFeatured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
  courseTaken: string;
  avatarUrl?: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const BRANCHES = [
  'Accra Branch',
  'Kumasi Branch',
  'Takoradi / Cape Coast Branch',
  'Nkawkaw Branch',
];
export const CAMPUSES = BRANCHES;

export const PRACTICAL_TIME_SLOTS = [
  'Morning (7:00 AM – 10:00 AM)',
  'Midday (10:00 AM – 1:00 PM)',
  'Afternoon (2:00 PM – 5:00 PM)',
  'Evening (5:00 PM – 7:00 PM)',
  'Weekend Cohort (Saturdays & Sundays)',
  'Flexible / Custom Working Hours',
];

export const DIGITAL_PAYMENT_METHODS = [
  'Mobile Money (via Paystack)',
  'Bank / Card (via Paystack)',
];

export const TRANSMISSION_TYPES = [
  'Both (Manual & Automatic)',
  'Automatic Transmission',
  'Manual Transmission',
];

export const DRIVING_EXPERIENCE_OPTIONS = [
  'No experience',
  'Beginner',
  'Less than 2 years',
  '2–5 years',
  'Over 5 years',
];

export const OTHER_TRAINING_TYPE = 'Other';

export const PREFERRED_TRAINING_TYPES = [
  'Beginner Driving Training',
  'Refresher Driving Training',
  'Defensive Driving',
  'Professional Driving',
  'Corporate Fleet Driver Training',
  OTHER_TRAINING_TYPE,
];

export interface NextLesson {
  title: string;
  date: string;
  time: string;
  instructor: string;
  type: string;
  linkOrLocation: string;
  videoUrl?: string;
  hasLiveQA?: boolean;
}

export interface StudentProfile {
  id: string;
  studentId: string;
  fullName: string;
  email: string;
  phone: string;
  idType?: string;
  idNumber?: string;
  emergencyContactName?: string;
  emergencyContactRelation?: string;
  emergencyContactPhone?: string;
  passportPhotoUrl?: string;
  courseEnrolled: string;
  packageEnrolled: string;
  registrationDate: string;
  status: 'In Progress' | 'Completed' | 'Pending Assessment';
  completedStages: number; // out of 6
  paymentStatus?: string;
  nextLesson?: NextLesson;
  theoryExamScore?: number;
  mockTestStatus?: string;
  eyeTestUrl?: string;
  eyeTestStatus?: 'Not Uploaded' | 'Pending Verification' | 'Approved' | 'Rejected';
  eyeTestDate?: string;
  eyeTestNotes?: string;
  dvlaTestStatus?: string;
  dvlaTestDate?: string;
}


export const DIVISIONS_DATA: Division[] = [
  {
    id: 'div-driving',
    name: 'Driving School & Consultancy',
    slug: 'driving-school',
    tagline: 'Rehotech — Your Journey, Our Commitment.',
    shortDescription: 'Specialised driver training for individuals and corporate organisations, DVLA licensing support, practical in-car lessons, defensive driving, and professional road safety consultancy.',
    fullDescription: 'Our Driving School & Consultancy division provides specialised driver training for individuals and corporate organisations. We offer comprehensive theory and practical lessons, DVLA licensing facilitation, defensive driving techniques, and professional road safety consultancy services.',
    accentColor: '#1D4ED8',
    iconName: 'Car',
    status: 'active',
    features: [
      'Specialised Training for Individuals & Corporate Organisations',
      'DVLA-Compliant Curriculum & Certification Pathway',
      'Defensive Driving, Road Safety & Professional Mindset',
      'Modern Training Fleet (Manual & Automatic)',
      'Professional Road Safety Consultancy Services'
    ]
  },
  {
    id: 'div-accident-claims',
    name: 'Auto Klinick: Motor Accident Claims Assistance',
    slug: 'accident-claims',
    tagline: 'Rehotech — Beyond Driving, Beyond Expectations.',
    shortDescription: 'Comprehensive assistance for motor accident claims, incident documentation, insurance liaison, and prompt settlement processing.',
    fullDescription: 'Professional advisory and claims management for individual motorists and corporate fleets involved in road accidents. We handle evidence gathering, damage assessment, insurer coordination, and claims follow-up to ensure fair and prompt resolution.',
    accentColor: '#0284C7',
    iconName: 'ShieldCheck',
    status: 'active',
    features: [
      'Accident Incident Documentation & Assessment',
      'Insurance Company Liaison & Claims Filing',
      'Third-Party & Comprehensive Claim Advisory',
      'Corporate Fleet Accident Case Management',
      'Resolution Tracking & Settlement Verification'
    ]
  },
  {
    id: 'div-mining',
    name: 'Mining Support Services',
    slug: 'mining-support',
    tagline: 'Operational Reliability & Safety Excellence in Mining',
    shortDescription: 'Critical site logistics, heavy duty equipment deployment, personnel transport, and specialized contractor operations for mining hubs.',
    fullDescription: "Delivering dependable, client-focused operational assistance with strict attention to environmental protection, workforce health, and regulatory adherence across Ghana's mining corridors.",
    accentColor: '#D97706',
    iconName: 'Pickaxe',
    status: 'active',
    features: [
      'Heavy Equipment Logistics & Supply Support',
      'Mining Site Personnel Transport Services',
      'Strict HSEQ Compliance & Safety Protocol',
      'Contractor Operations & Equipment Fleet Care',
      'Tailings & Environmental Regulation Adherence'
    ]
  },
  {
    id: 'div-building-construction',
    name: 'Building Construction & Property Management',
    slug: 'building-construction',
    tagline: 'Quality Construction & Reliable Property Solutions',
    shortDescription: 'Professional building construction and comprehensive property management services for residential, commercial, and institutional clients.',
    fullDescription: 'Delivering high-quality construction projects and dependable property management solutions across Ghana. From residential builds and commercial developments to full property oversight, we provide end-to-end construction and facilities management services.',
    accentColor: '#059669',
    iconName: 'Building',
    status: 'active',
    features: [
      'Residential & Commercial Building Construction',
      'Institutional & Industrial Project Delivery',
      'Property Management & Facilities Oversight',
      'Renovation, Refurbishment & Extension Works',
      'Project Supervision & Quality Assurance'
    ]
  },
  {
    id: 'div-car-rental-towing',
    name: 'Car Rental & Vehicle Towing',
    slug: 'car-rental-towing',
    tagline: 'Reliable Fleet Hire & 24/7 Emergency Recovery Services',
    shortDescription: 'Executive sedans, SUVs, and commercial vehicles for corporate lease and daily hire, plus 24/7 emergency breakdown towing and roadside recovery.',
    fullDescription: "Supplying dependable, fully maintained, and comprehensively insured vehicles for Ghana's urban and regional road conditions, alongside round-the-clock emergency recovery and towing solutions utilizing modern flatbed carriers and wheel-lift tow trucks.",
    accentColor: '#2563EB',
    iconName: 'Truck',
    status: 'active',
    features: [
      'Corporate Long-Term Leases & Daily Rentals',
      'Executive Sedans, 4x4 SUVs & Utility Fleet',
      '24/7 Emergency Breakdown & Towing Response',
      'Damage-Free Flatbed & Wheel-Lift Recovery',
      'Inter-City Long-Distance Vehicle Transit'
    ]
  },
  {
    id: 'div-insurance-assessor',
    name: 'Auto Klinick: Insurance Assessor & Vehicle Evaluation',
    slug: 'insurance-assessor',
    tagline: 'Rehotech — Beyond Driving, Beyond Expectations.',
    shortDescription: 'Independent vehicle damage assessment, pre-purchase inspection, insurance loss adjustment, and certified vehicle valuation services.',
    fullDescription: 'Providing certified, independent vehicle damage and valuation assessments for insurance companies, private clients, and corporate fleets. Our evaluations support accurate claims settlement, pre-purchase decision-making, and regulatory compliance.',
    accentColor: '#7C3AED',
    iconName: 'ClipboardCheck',
    status: 'active',
    features: [
      'Independent Vehicle Damage Assessment',
      'Insurance Loss Adjustment & Reporting',
      'Certified Pre-Purchase Vehicle Inspection',
      'Market Valuation & Depreciation Reports',
      'Fleet Condition Audits for Corporate Clients'
    ]
  }
];


export const COURSES_DATA: Course[] = [
  {
    id: 'course-beginner-license',
    code: 'RDS-101',
    title: 'Beginner Driver with License',
    slug: 'beginner-driver-with-license',
    category: 'Beginner',
    duration: '4 to 6 Weeks',
    theoryHours: '20 Hours Theory ( Zoom / In person )',
    practicalHours: '24 Hours On-Wheel',
    price: 2600,
    isPopular: true,
    summary: 'Our flagship all-inclusive training program for absolute beginners desiring mastery of driving fundamentals and an official DVLA driver\'s license.',
    description: 'Designed from the ground up to cultivate defensive, cautious, and proficient drivers. Includes comprehensive Theory ( Zoom / In person ), intensive one-on-one modern training fleet lessons, computerized DVLA mock tests, and complete license issuance facilitation.',
    curriculum: [
      'Road Signs, Markings, and Ghana Highway Code',
      'Vehicle Handling, Controls, and Pre-Trip Inspections',
      'Defensive Driving and Hazard Anticipation',
      'Maneuvering: Three-Point Turns, Reversing, and Parallel Parking',
      'Night Driving & Adverse Weather Adaptation',
      'DVLA Computerized Theory Exam Prep & Mock Tests'
    ],
    prerequisites: ['Valid Ghana Card or Passport', 'Minimum age 18 years'],
    certification: 'Official DVLA Driver\'s License (Class B) + Rehotech Certificate of Competency'
  },
  {
    id: 'course-beginner-no-license',
    code: 'RDS-102',
    title: 'Beginner Driver without License',
    slug: 'beginner-driver-without-license',
    category: 'Beginner',
    duration: '3 to 4 Weeks',
    theoryHours: '16 Hours Theory ( Zoom / In person )',
    practicalHours: '20 Hours On-Wheel',
    price: 1900,
    summary: 'Complete foundational driver training for learners focusing purely on driving competence, muscle memory, and vehicle mastery without immediate DVLA licensing fees.',
    description: 'Ideal for students, teenagers preparing for future driving, or individuals who wish to master defensive road handling before applying for an official license later.',
    curriculum: [
      'Pedal Coordination (Clutch, Brake, Accelerator)',
      'Steering Methods & Spatial Awareness',
      'City Traffic Navigation (Roundabouts, Flyovers & Junctions)',
      'Basic Vehicle Maintenance Essentials & Tyre Changing',
      'Defensive Driving Principles'
    ],
    prerequisites: ['Minimum age 16 years (with guardian consent) or 18+'],
    certification: 'Rehotech Driving School Graduate Certificate of Competency'
  },
  {
    id: 'course-polish-license',
    code: 'RDS-103',
    title: 'Polish with License',
    slug: 'polish-with-license',
    category: 'Advanced',
    duration: '2 to 3 Weeks',
    theoryHours: '10 Hours Theory ( Zoom / In person )',
    practicalHours: '15 Hours On-Wheel',
    price: 2550,
    summary: 'Targeted maneuver refinement and confidence clinic combined with complete DVLA theory verification and official driver\'s license processing.',
    description: 'Perfect for drivers who know basic driving but need precision parking clinics, highway merging confidence, and official DVLA license acquisition.',
    curriculum: [
      'Precision Reverse & Parallel Parking Mastery',
      'Hill Starts & Half-Clutch Mastery (Manual & Automatic)',
      'Heavy Traffic & Rush-Hour Navigation',
      'Highway Cruising & Night Driving Practice',
      'DVLA Theory & Practical Test Simulation'
    ],
    prerequisites: ['Demonstrated basic vehicle handling', 'Valid Ghana Card or Passport'],
    certification: 'Official DVLA Driver\'s License (Class B) + Competency Certificate'
  },
  {
    id: 'course-polish-no-license',
    code: 'RDS-104',
    title: 'Polish without License',
    slug: 'polish-without-license',
    category: 'Advanced',
    duration: '1 to 2 Weeks',
    theoryHours: '6 Hours Theory ( Zoom / In person )',
    practicalHours: '12 Hours On-Wheel',
    price: 1850,
    summary: 'Targeted skills booster and anxiety elimination clinic for licensed or returning drivers without licensing fees.',
    description: 'Overcome driving fear, master tricky roundabouts, eliminate hill start rollback, and refine tight parking maneuvers under professional guidance on our modern training fleet.',
    curriculum: [
      'Parallel Parking & Tight Space Reversing',
      'Steep Incline Starts & Stop-and-Go Traffic',
      'Complex Roundabouts & Intersection Right-of-Way',
      'Emergency Braking & Defensive Collision Avoidance'
    ],
    prerequisites: ['Existing learner permit, expired license, or foreign driver license'],
    certification: 'Advanced Skills Refinement Certificate'
  },
  {
    id: 'course-executive',
    code: 'RDS-105',
    title: 'Executive All-Inclusive',
    slug: 'executive-all-inclusive',
    category: 'Executive',
    duration: '4 to 6 Weeks Turnkey',
    theoryHours: 'Unlimited Theory ( Zoom / In person )',
    practicalHours: '30 Hours VIP Training',
    price: 4000,
    isPopular: true,
    summary: 'Our premium turnkey VIP executive package: complete hands-off peace of mind with dedicated one-on-one senior instructor, door-to-door transit, and all licensing steps handled.',
    description: 'Designed for busy executives, diplomats, and professionals. Features priority booking, personalized training pace, complete DVLA exam registration, test car facilitation, and license home delivery.',
    curriculum: [
      'VIP Personalized Theory (Zoom & In-Person Clinics)',
      'Comprehensive Highway Code & Defensive Roadcraft',
      'Executive Chauffeur-Standard Defensive Techniques',
      'Adverse Weather, Night Driving, and Emergency Protocols',
      'Full DVLA Examination Booking, VIP Testing Escort & License Issuance'
    ],
    prerequisites: ['Valid Ghana Card or Passport', 'Minimum age 18 years'],
    certification: 'Official DVLA Driver\'s License (Class B) + Rehotech Executive Competency Certificate'
  },
  {
    id: 'course-license-only',
    code: 'RDS-106',
    title: 'License Only',
    slug: 'license-only',
    category: 'Specialized',
    duration: '1 to 2 Weeks',
    theoryHours: '8 Hours (Refresher & Mock)',
    practicalHours: '4 Hours Evaluation',
    price: 1750,
    summary: 'Accelerated track for proficient drivers who drive confidently but require formal DVLA theory examination prep, verification, and legitimate license acquisition.',
    description: 'This accelerated track reviews highway safety laws, verifies road proficiency, prepares you for the computerized exam, and books your official DVLA test.',
    curriculum: [
      'Ghana Highway Code & Road Regulations Review',
      'DVLA Computerized Theory Exam Prep & Mock Tests',
      'Driving Competency Assessment on Modern Training Fleet',
      'Official DVLA Road Test Facilitation & Scheduling'
    ],
    prerequisites: ['Demonstrated driving ability', 'Valid Ghana Card or Passport'],
    certification: 'Official DVLA Driver\'s License'
  }
];

export const PACKAGES_DATA: PackageTier[] = [
  {
    id: 'pkg-regular-no-license',
    name: 'Regular without license',
    badge: 'Comprehensive',
    price: 2300,
    period: '6 weeks',
    isFeatured: false,
    description: 'Full 6-week foundational driver training course focusing on vehicle control, maneuvers, and highway safety without DVLA licensing fees.',
    inclusions: [
      '6 Weeks In-Car Practical Lessons on Modern Training Fleet',
      'Theory & Road Safety Lectures (Zoom / In-person)',
      'Ghana Highway Code & Study Materials Provided',
      'Reverse, Parallel Parking & Hill Control Clinic',
      'Certificate of Competence upon completion'
    ],
    exclusions: ['DVLA License Processing'],
    recommendedFor: 'Beginners desiring complete driving skills before licensing'
  },
  {
    id: 'pkg-regular-std-license',
    name: 'Regular with standard license',
    badge: 'Most Popular',
    price: 2950,
    period: '6 weeks',
    isFeatured: true,
    description: 'Our flagship 6-week beginner program including complete in-car training, theory, and standard official DVLA driver\'s license facilitation.',
    inclusions: [
      '6 Weeks Comprehensive In-Car Lessons on Modern Training Fleet',
      'Full Theory, Hazard Perception & Highway Code Lectures',
      'Learner Permit Clearance & Verification',
      'DVLA Computerized Mock Examination Prep',
      'Official DVLA Driver\'s License (Standard Processing)'
    ],
    recommendedFor: 'New learners seeking thorough training with standard official license'
  },
  {
    id: 'pkg-regular-prem-license',
    name: 'Regular with premium license',
    badge: 'Premium Track',
    price: 3200,
    period: '6 weeks',
    isFeatured: false,
    description: 'Complete 6-week driver education with premium expedited DVLA license scheduling, priority test escort, and personalized instructor support.',
    inclusions: [
      '6 Weeks In-Car Practical Lessons on Modern Training Fleet',
      'Priority Theory Sessions & Interactive Mock Exams',
      'Expedited Learner Permit Clearance',
      'Priority DVLA Road Test Booking & VIP Escort',
      'Official DVLA Driver\'s License (Premium Track)'
    ],
    recommendedFor: 'Learners seeking comprehensive training with expedited licensing support'
  },
  {
    id: 'pkg-express-no-license',
    name: 'Express without license',
    badge: 'Fast Track',
    price: 2700,
    period: '3 weeks',
    isFeatured: false,
    description: 'Accelerated 3-week intensive program designed for fast-paced learners desiring rapid driving competence and daily road practice.',
    inclusions: [
      '3 Weeks Intensive Daily Practical Lessons',
      'Fast-Track Theory & Road Safety Modules',
      'Highway Cruising, Roundabouts & Hill Starts',
      'Certificate of Competence upon completion'
    ],
    exclusions: ['DVLA License Processing'],
    recommendedFor: 'Fast learners needing rapid driving competence in 3 weeks'
  },
  {
    id: 'pkg-express-std-license',
    name: 'Express with standard license',
    badge: 'Recommended',
    price: 3350,
    period: '3 weeks',
    isFeatured: true,
    description: 'Intensive 3-week accelerated driver training paired with standard DVLA computerized test prep and official license facilitation.',
    inclusions: [
      '3 Weeks Intensive Practical Wheel Training',
      'Fast-Track Theory & Mock Exam Preparation',
      'Learner Permit Clearance & Processing',
      'Official DVLA Road Test Booking & Facilitation',
      'Official DVLA Driver\'s License (Standard Processing)'
    ],
    recommendedFor: 'Learners needing fast 3-week training combined with official licensing'
  },
  {
    id: 'pkg-express-prem-license',
    name: 'Express with premium license',
    badge: 'VIP Express',
    price: 3600,
    period: '3 weeks',
    isFeatured: false,
    description: 'VIP fast-track training program combining 3-week intensive coaching with expedited priority DVLA licensing and personal escort.',
    inclusions: [
      '3 Weeks Intensive Practical Coaching on Modern Fleet',
      'One-on-One Dedicated Senior Instructor',
      'Fast-Track DVLA Exam Prep & Priority Test Scheduling',
      'Official DVLA Driver\'s License (Premium Track)'
    ],
    recommendedFor: 'Busy executives & professionals needing quick 3-week mastery with VIP licensing'
  },
  {
    id: 'pkg-polish-no-license',
    name: 'Polishing without license',
    badge: 'Refresher',
    price: 1800,
    period: '2-4 weeks',
    isFeatured: false,
    description: 'Targeted maneuvers and anxiety elimination refresher course for licensed or returning drivers without licensing fees.',
    inclusions: [
      '2-4 Weeks Practical Refinement Lessons',
      'Parallel Parking, Bay Parking & Reverse Clinic',
      'Steep Incline Starts & Stop-and-Go Traffic',
      'Roundabouts & Defensive Collision Avoidance'
    ],
    exclusions: ['DVLA License Processing'],
    recommendedFor: 'Drivers needing confidence booster and maneuver refinement'
  },
  {
    id: 'pkg-polish-std-license',
    name: 'Polishing with standard license',
    badge: 'Refresher + License',
    price: 2450,
    period: '2-4 weeks',
    isFeatured: false,
    description: 'Targeted skills polishing combined with standard DVLA theory verification, mock exam prep, and official driver\'s license acquisition.',
    inclusions: [
      '2-4 Weeks Practical Skills Refinement',
      'Parking & Maneuver Precision Clinic',
      'DVLA Theory Review & Computerized Mock Exam Prep',
      'Official DVLA Driver\'s License (Standard Processing)'
    ],
    recommendedFor: 'Proficient drivers needing skill refinement and standard official license'
  },
  {
    id: 'pkg-polish-prem-license',
    name: 'Polishing with premium license',
    badge: 'VIP Polishing',
    price: 2700,
    period: '2-4 weeks',
    isFeatured: false,
    description: 'Precision maneuver training combined with expedited premium DVLA licensing support and priority test scheduling.',
    inclusions: [
      '2-4 Weeks Precision Practical Training',
      'Targeted Maneuvers & Hazard Perception',
      'Learner Permit Clearance & Processing',
      'Priority DVLA Exam Scheduling & Escort',
      'Official DVLA Driver\'s License (Premium Track)'
    ],
    recommendedFor: 'Proficient drivers wanting skills refinement with expedited premium licensing'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Kwesi Appiah',
    location: 'East Legon, Accra',
    role: 'Financial Analyst',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Rehotech made passing the DVLA test so seamless! The training cars are brand new and spotless. My instructor Mr. Mensah was extraordinarily patient and taught me defensive tricks I use every single day.',
    courseTaken: 'Beginner Driver with License'
  },
  {
    id: 'test-2',
    name: 'Abena Osei',
    location: 'Ahodwo, Kumasi',
    role: 'Entrepreneur',
    rating: 5,
    date: '1 month ago',
    comment: 'The flexible theory sessions (Zoom / In-person) were a game changer for my busy schedule. I attended lectures in the evening after work, and did my practicals on Saturday mornings. Passed both tests on my first attempt!',
    courseTaken: 'Executive All-Inclusive'
  },
  {
    id: 'test-3',
    name: 'Dr. Grace Addo',
    location: 'Airport Residential, Accra',
    role: 'Medical Officer',
    rating: 5,
    date: '3 weeks ago',
    comment: 'I hadn\'t driven in 4 years after relocating back to Ghana. The Polish with License course completely removed my fear of Accra roundabouts and heavy traffic. Highly professional, disciplined organization!',
    courseTaken: 'Polish with License'
  },
  {
    id: 'test-4',
    name: 'Emmanuel Mensah',
    location: 'UPSA Enclave, Accra',
    role: 'Graduate Student',
    rating: 5,
    date: 'Just recently',
    comment: 'Transparency in pricing is what won me over. No surprise fees, no hidden charges. Paying via MTN MoMo was super smooth, and the student portal kept all my timetable updates right on my phone.',
    courseTaken: 'Beginner Driver without License'
  }
];

export const FAQ_DATA: FAQItem[] = [
  // ── General Information ──────────────────────────────────────────
  {
    id: 'faq-gen-1',
    category: 'General Information',
    question: 'What is the Rehotech Student Portal?',
    answer: 'The Rehotech Digital Platform is our comprehensive online portal that allows students to register, select training courses, make digital payments, track learning stages, review lesson schedules, and receive instant notifications digitally—minimizing paperwork and maximizing training efficiency.'
  },
  {
    id: 'faq-gen-2',
    category: 'General Information',
    question: 'Is using the digital platform mandatory?',
    answer: 'While we strongly recommend using the Rehotech Student Portal for seamless lesson tracking, digital receipts, and real-time exam notifications, our branch admissions staff across Accra, Kumasi, Takoradi / Cape Coast, and Nkawkaw are always on hand to assist with guided digital registration.'
  },
  {
    id: 'faq-gen-3',
    category: 'General Information',
    question: 'How do I access the student portal?',
    answer: 'Once enrolled and tuition is confirmed, you receive an automated SMS and email containing your official Student ID (e.g., REHO-2026-050) and temporary secure PIN. Simply click "Student Portal" on our website and log in using your ID and PIN or phone number.'
  },

  // ── Registration & Account Management ────────────────────────────
  {
    id: 'faq-reg-1',
    category: 'Registration & Account Management',
    question: 'How do I register as a student?',
    answer: 'Registration is done online in four simple steps: (1) Fill in your personal information on our portal, (2) Choose your training course and preferred branch (Accra, Kumasi, Takoradi / Cape Coast, or Nkawkaw), (3) Upload a passport photo and valid Ghana Card, and (4) Complete tuition payment via our digital checkout.'
  },
  {
    id: 'faq-reg-2',
    category: 'Registration & Account Management',
    question: 'Can tertiary students receive a discount?',
    answer: 'Yes! We offer special student cohort rates and promotional group discounts for tertiary students presenting a valid university or polytechnic student ID card. Contact our help desk on 024 374 4631 for active branch promo codes.'
  },
  {
    id: 'faq-reg-3',
    category: 'Registration & Account Management',
    question: 'Can I update my personal details later?',
    answer: 'Yes. You can update your emergency contact, phone number, and preferred schedule directly inside the Rehotech Student Portal or by contacting your assigned branch coordinator.'
  },
  {
    id: 'faq-reg-4',
    category: 'Registration & Account Management',
    question: 'What are the requirements for enrolling in a driving course?',
    answer: 'Applicants must: (1) Be at least 18 years old for driver licensing (16+ with guardian consent for practical training), (2) Possess a valid Ghana Card (solely required for official DVLA biometric clearance), (3) Undergo a certified medical eye screening, and (4) Provide one clear passport-sized photo.'
  },
  {
    id: 'faq-reg-5',
    category: 'Registration & Account Management',
    question: 'Do I need prior driving experience to enroll?',
    answer: 'No prior driving experience is necessary. Our "Beginner Driver with License" and "Beginner Driver without License" courses are specifically designed for absolute novices, taking you step-by-step from pedal basics to confident road mastery.'
  },

  // ── Lesson Booking & Scheduling ──────────────────────────────────
  {
    id: 'faq-sched-1',
    category: 'Lesson Booking & Scheduling',
    question: 'How do I book driving lessons?',
    answer: 'Lessons are booked through the digital platform or with your dedicated training coordinator by selecting: (1) Your available dates and practical time slot (Morning, Midday, Afternoon, Evening, or Weekend Cohort), (2) Preferred branch location, and (3) Transmission type (Both Manual & Automatic default, or single mode preference).'
  },
  {
    id: 'faq-sched-2',
    category: 'Lesson Booking & Scheduling',
    question: 'Can I reschedule a lesson?',
    answer: 'Yes. Lessons can be rescheduled directly via the Student Portal or by notifying your instructor at least 24 hours in advance to ensure slot re-allocation without forfeiture.'
  },
  {
    id: 'faq-sched-3',
    category: 'Lesson Booking & Scheduling',
    question: 'What happens if I miss a lesson?',
    answer: 'If you miss a scheduled session due to an emergency, notify your coordinator promptly. Makeup practical sessions can be booked subject to instructor fleet availability.'
  },
  {
    id: 'faq-sched-4',
    category: 'Lesson Booking & Scheduling',
    question: 'Are lessons available on weekends or after working hours?',
    answer: 'Yes! We operate dedicated Weekend Cohorts (Saturdays & Sundays) as well as early morning and evening slots tailored specifically for working executives, university students, and busy professionals.'
  },
  {
    id: 'faq-sched-5',
    category: 'Lesson Booking & Scheduling',
    question: 'How long does it take to complete a driving course?',
    answer: 'Regular comprehensive courses typically span 4 to 6 weeks. Accelerated fast-track programs can be completed within 2 to 3 weeks depending on your weekly practical lesson availability and scheduled DVLA test dates.'
  },

  // ── Digital Payments & Receipts ──────────────────────────────────
  {
    id: 'faq-pay-1',
    category: 'Digital Payments & Receipts',
    question: 'What payment methods are accepted?',
    answer: 'Rehotech operates a strictly digital payment policy for transparency, prompt accounting, and learner security. All payments are handled outside Rehotech through Paystack, our trusted licensed third-party payment partner, accepting: Mobile Money (MTN MoMo, Telecel Cash, AT Money) and Bank / Card (Visa, Mastercard, GH-Link). Cash payments are not accepted.'
  },
  {
    id: 'faq-pay-2',
    category: 'Digital Payments & Receipts',
    question: 'Will I receive an official receipt for my payment?',
    answer: 'Yes. Immediately after digital payment is confirmed, an official digital receipt with a unique transaction reference code is automatically sent to your registered email and SMS, and is permanently stored in your Student Portal profile.'
  },

  // ── Vehicle Use & Instructor Monitoring ──────────────────────────
  {
    id: 'faq-veh-1',
    category: 'Vehicle Use & Instructor Monitoring',
    question: 'What types of vehicles are used for training?',
    answer: 'Our modern training fleet consists of well-maintained saloon cars and SUVs in both manual and automatic transmission, all fitted with certified auxiliary safety controls and instructor overrides for maximum learner safety.'
  },
  {
    id: 'faq-veh-2',
    category: 'Vehicle Use & Instructor Monitoring',
    question: 'Are Rehotech vehicles digitally monitored?',
    answer: 'Yes. All training fleet vehicles are digitally tracked via real-time GPS fleet telemetry to ensure route compliance, student safety, punctuality, and verifiable lesson durations.'
  },
  {
    id: 'faq-veh-3',
    category: 'Vehicle Use & Instructor Monitoring',
    question: 'What does the tracking system monitor?',
    answer: 'The telemetry monitors lesson start and completion timestamps, session mileage, driving speed, and route adherence. It does not record personal conversations or compromise student privacy.'
  },
  {
    id: 'faq-veh-4',
    category: 'Vehicle Use & Instructor Monitoring',
    question: 'What happens if an instructor drives beyond my booked lesson time?',
    answer: 'Instructors are strictly scheduled to deliver your full paid on-wheel hours. If a lesson is cut short or delayed, the missing minutes are logged and credited to your next practical session.'
  },
  {
    id: 'faq-veh-5',
    category: 'Vehicle Use & Instructor Monitoring',
    question: 'Does vehicle tracking affect student privacy?',
    answer: 'Absolutely not. Telemetry is strictly utilized for road safety audits, route verification, and operational fleet logistics in full compliance with Ghana Data Protection standards.'
  },

  // ── Training Progress, Testing & Certification ───────────────────
  {
    id: 'faq-prog-1',
    category: 'Training Progress, Testing & Certification',
    question: 'Can I track my learning progress?',
    answer: 'Yes! Through the Rehotech Student Portal, students can view: (1) Total curriculum stages completed out of 5, (2) Instructor feedback and competency remarks, (3) Upcoming lesson details, and (4) Official DVLA mock exam readiness.'
  },
  {
    id: 'faq-prog-2',
    category: 'Training Progress, Testing & Certification',
    question: 'Will my training records be stored digitally?',
    answer: 'Yes, all your attendance hours, eye screening clearance, computerized mock exam scores, and DVLA registration progress are securely preserved in your permanent digital student file.'
  },
  {
    id: 'faq-prog-3',
    category: 'Training Progress, Testing & Certification',
    question: 'Can I take the official driving test using the school’s vehicle?',
    answer: 'Yes. For all license packages (Beginner Driver with License, Polish with License, Executive All-Inclusive, and License Only), we provide the familiar training vehicle for your official DVLA in-traffic driving examination.'
  },
  {
    id: 'faq-prog-4',
    category: 'Training Progress, Testing & Certification',
    question: 'Will I receive a certificate after completing the course?',
    answer: 'Yes! Upon fulfilling all practical driving competencies and passing your final evaluation, you receive an official Rehotech Driving School Certificate of Competence alongside your DVLA Driver’s License.'
  },

  // ── Notifications & Communication ────────────────────────────────
  {
    id: 'faq-notif-1',
    category: 'Notifications & Communication',
    question: 'Will I receive lesson reminders?',
    answer: 'Yes. Automated reminders are sent via SMS, email, and portal notifications before each scheduled practical lesson or Theory ( Zoom / In person ) session.'
  },
  {
    id: 'faq-notif-2',
    category: 'Notifications & Communication',
    question: 'How will Rehotech communicate important updates?',
    answer: 'Official announcements, class timetable revisions, and DVLA examination schedules are communicated via instant SMS, registered email alerts, and the Student Portal noticeboard.'
  },

  // ── Technical Support & Issues ───────────────────────────────────
  {
    id: 'faq-supp-1',
    category: 'Technical Support & Issues',
    question: 'What should I do if I experience technical difficulties?',
    answer: 'You can use the in-portal support messaging feature or contact Rehotech Customer Support on 024 374 4631 / 055 123 4567 during working hours (Monday to Saturday, 7:30 AM – 6:00 PM).'
  },
  {
    id: 'faq-supp-2',
    category: 'Technical Support & Issues',
    question: 'What if I forget my login details?',
    answer: 'You can use the "Forgot PIN / Reset Login" link on the student portal login page using your registered phone number or email, or contact support at 024 374 4631 for immediate assistance.'
  },

  // ── Data Protection & Security ───────────────────────────────────
  {
    id: 'faq-sec-1',
    category: 'Data Protection & Security',
    question: 'Is my data safe on the platform?',
    answer: 'Yes. Rehotech employs modern 256-bit SSL encryption, restricted access controls, and secure cloud storage to protect all personal identity records and payment data.'
  },
  {
    id: 'faq-sec-2',
    category: 'Data Protection & Security',
    question: 'Will my data be shared with third parties?',
    answer: 'No. Student data is never sold, leased, or shared with third parties, except with the official Driver and Vehicle Licensing Authority (DVLA) as legally required for driver\'s license registration and certification.'
  }
];

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  id: 'stu-8849',
  studentId: 'REHO-2026-049',
  fullName: 'Kofi Boateng',
  email: 'kofi.boateng@example.com',
  phone: '024 374 4631',
  idType: 'Ghana Card',
  idNumber: 'GHA-721839201-4',
  emergencyContactName: 'Mary Otoo',
  emergencyContactRelation: 'Spouse',
  emergencyContactPhone: '055 123 4567',
  passportPhotoUrl: '/images/license-success.jpg',
  courseEnrolled: 'Beginner Driver with License',
  packageEnrolled: 'Executive All-Inclusive',
  registrationDate: '12th Oct 2026',
  status: 'In Progress',
  completedStages: 3,
  paymentStatus: 'Paid',
  nextLesson: {
    title: 'Roundabout Navigation & Highway Merging',
    date: 'Tomorrow, Thursday',
    time: '10:00 AM - 11:30 AM',
    instructor: 'Mr. David Mensah (Certified Senior Instructor)',
    type: 'Practical Wheel',
    linkOrLocation: 'Accra Depot / East Legon bypass',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    hasLiveQA: true,
  },
  theoryExamScore: 92,
  mockTestStatus: 'Passed (94%)',
  eyeTestUrl: '/images/eye-test-sample.jpg',
  eyeTestStatus: 'Approved',
  eyeTestDate: '14th Oct 2026',
  eyeTestNotes: 'Verified: 20/20 corrected vision by certified optometrist.',
  dvlaTestStatus: 'Scheduled',
  dvlaTestDate: '28th Oct 2026'
};

