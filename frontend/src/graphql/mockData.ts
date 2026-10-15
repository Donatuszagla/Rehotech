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
  category: 'Beginner' | 'Advanced' | 'Specialized' | 'Commercial';
  duration: string;
  theoryHours: string;
  practicalHours: string;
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
  category: 'Enrolment' | 'Licensing' | 'Lessons' | 'Payment';
  question: string;
  answer: string;
}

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
  completedStages: number; // out of 5
  paymentStatus?: string;
  nextLesson?: NextLesson;
  theoryExamScore?: number;
  mockTestStatus?: string;
}


export const DIVISIONS_DATA: Division[] = [
  {
    id: 'div-driving',
    name: 'Driving School & Consultancy',
    slug: 'driving-school',
    tagline: 'Knowledge, Skills & Professional Mindset for Safe Driving',
    shortDescription: 'Specialised driver training for individuals and corporate organisations, DVLA licensing support, dual-control practicals, defensive driving, and professional road safety consultancy.',
    fullDescription: 'Our Driving School & Consultancy division provides specialised driver training for individuals and corporate organisations. We offer comprehensive theory and practical lessons, DVLA licensing facilitation, defensive driving techniques, and professional road safety consultancy services.',
    accentColor: '#1D4ED8',
    iconName: 'Car',
    status: 'active',
    features: [
      'Specialised Training for Individuals & Corporate Organisations',
      'DVLA-Compliant Curriculum & Certification Pathway',
      'Defensive Driving, Road Safety & Professional Mindset',
      'Dual-Control Vehicle Fleet (Manual & Automatic)',
      'Professional Road Safety Consultancy Services'
    ]
  },
  {
    id: 'div-accident-claims',
    name: 'Motor Accident Claims Assistance',
    slug: 'accident-claims',
    tagline: 'Professional Claims Guidance & Settlement Facilitation',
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
    name: 'Insurance Assessor & Vehicle Evaluation',
    slug: 'insurance-assessor',
    tagline: 'Independent, Accurate & Professional Vehicle Assessment',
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
    id: 'course-new-full',
    code: 'RDS-101',
    title: 'New Licenses and Training',
    slug: 'new-licenses-and-training',
    category: 'Beginner',
    duration: '4 to 6 Weeks',
    theoryHours: '20 Hours (Zoom & Physical)',
    practicalHours: '24 Hours On-Wheel',
    isPopular: true,
    summary: 'Our flagship all-inclusive training program for absolute beginners desiring mastery of driving fundamentals and an official DVLA driver\'s license.',
    description: 'Designed from the ground up to cultivate defensive, cautious, and proficient drivers. Includes digital theory sessions delivered via live Zoom, in-house eye testing, intensive one-on-one dual-control car lessons, mock tests, and complete license issuance facilitation.',
    curriculum: [
      'Road Signs, Markings, and Ghana Highway Code',
      'Vehicle Handling, Controls, and Pre-Trip Inspections',
      'Defensive Driving and Hazard Anticipation',
      'Maneuvering: Three-Point Turns, Reversing, and Parallel Parking',
      'Night Driving & Adverse Weather Adaptation',
      'DVLA Computerized Theory Exam Prep & Mock Tests'
    ],
    prerequisites: ['Valid Ghana Card / National ID', 'Minimum age 18 years', 'Medical eye assessment (conducted on-site)'],
    certification: 'Official DVLA Driver\'s License (Class B) + Rehotech Certificate of Competency'
  },
  {
    id: 'course-new-license',
    code: 'RDS-102',
    title: 'New License Only',
    slug: 'new-license-only',
    category: 'Specialized',
    duration: '1 to 2 Weeks',
    theoryHours: '8 Hours (Refresher)',
    practicalHours: '4 Hours Evaluation',
    summary: 'Tailored for experienced drivers who know how to drive but require formal DVLA theory testing, verification, and legitimate license acquisition.',
    description: 'This accelerated track verifies road proficiency, conducts certified eye testing, reviews highway safety laws, and arranges official DVLA road safety assessment appointments.',
    curriculum: [
      'Comprehensive Highway Code & Road Regulations Review',
      'DVLA Theory Examination Testing Strategies',
      'Driving Assessment & Error Correction on Dual-Control Fleet',
      'Official Road Test Simulation'
    ],
    prerequisites: ['Demonstrated driving ability', 'Valid Ghana Card / National ID', 'Pass eye test'],
    certification: 'Official DVLA Driver\'s License'
  },
  {
    id: 'course-training-only',
    code: 'RDS-103',
    title: 'Practical Training Only',
    slug: 'training-only',
    category: 'Beginner',
    duration: '3 to 4 Weeks',
    theoryHours: '12 Hours (Zoom)',
    practicalHours: '20 Hours On-Wheel',
    summary: 'Focuses entirely on driving competence, muscle memory, and vehicle mastery without immediate licensing fees.',
    description: 'Ideal for students, teenagers preparing for future driving, or individuals who already hold a license from another jurisdiction and need hands-on Ghanaian road mastery.',
    curriculum: [
      'Pedal Coordination (Clutch, Brake, Accelerator)',
      'Steering Methods & Spatial Awareness',
      'City Traffic Navigation (Roundabouts, Flyovers & Junctions)',
      'Basic Vehicle Maintenance Essentials & Tyre Changing'
    ],
    prerequisites: ['Minimum age 16 years (with parent consent) or 18+'],
    certification: 'Rehotech Driving School Graduate Certificate'
  },
  {
    id: 'course-polish-up',
    code: 'RDS-104',
    title: 'Polish Up Course',
    slug: 'polish-up',
    category: 'Advanced',
    duration: '1 to 2 Weeks',
    theoryHours: '4 Hours',
    practicalHours: '10 Hours On-Wheel',
    summary: 'Targeted maneuvers and specific skill refinement to overcome driving anxiety and master tricky real-world scenarios.',
    description: 'Perfect for drivers who struggle with parallel parking, reversing into tight spots, steep hill starts without rolling back, or merging onto high-speed highways.',
    curriculum: [
      'Precision Reverse & Parallel Parking Mastery',
      'Hill Starts & Half-Clutch Mastery (Manual & Automatic)',
      'Heavy Traffic & Rush-Hour Navigation (Accra / Kumasi corridors)',
      'Emergency Braking & Skid Recovery Techniques'
    ],
    prerequisites: ['Existing learner permit or driver license'],
    certification: 'Advanced Skills Competency Endorsement'
  },
  {
    id: 'course-refresher',
    code: 'RDS-105',
    title: 'Refresher Driving Course',
    slug: 'refresher-driving',
    category: 'Advanced',
    duration: '2 Weeks',
    theoryHours: '6 Hours (Zoom)',
    practicalHours: '12 Hours On-Wheel',
    summary: 'Designed for previously licensed drivers returning to the wheel after a prolonged break or relocation to Ghana.',
    description: 'Rebuild your road confidence, understand current Ghanaian road laws and traffic enforcement protocols, and regain smooth defensive road habits.',
    curriculum: [
      'Re-establishing Spatial Judgment & Road Confidence',
      'Modern Traffic Dynamics & Intersection Etiquette',
      'Defensive Driving Refresher & Eco-Driving Habits',
      'Highway Cruising & Night Driving Practice'
    ],
    prerequisites: ['Valid or expired driver\'s license'],
    certification: 'Refresher Driving Excellence Certificate'
  },
  {
    id: 'course-upgrading',
    code: 'RDS-106',
    title: 'License Upgrading',
    slug: 'license-upgrading',
    category: 'Commercial',
    duration: '3 to 5 Weeks',
    theoryHours: '16 Hours',
    practicalHours: '20 Hours Heavy Fleet',
    summary: 'Upgrade your existing Class B license to Class C (Commercial Goods) or Class D/E (Heavy Vehicles & Bus Transit).',
    description: 'Professional commercial driver development covering heavy vehicle dynamics, air brake systems, load securing, passenger safety, and DVLA commercial licensing protocols.',
    curriculum: [
      'Heavy Vehicle Pre-Trip Inspection Protocols',
      'Air Brake Systems & Pneumatic Operation',
      'Turning Radii, Blind Spots, and Articulated Dynamics',
      'Logbook Management, Rest Hours, and Fleet Regulations'
    ],
    prerequisites: ['Minimum 2 years holding valid Class B license', 'Medical fitness clearance'],
    certification: 'DVLA Class C/D/E Commercial License Accreditation'
  }
];

export const PACKAGES_DATA: PackageTier[] = [
  {
    id: 'pkg-polish',
    name: 'Polish Up / Skills Booster',
    price: 850,
    period: 'Flexible Schedule',
    description: 'Perfect for targeting specific maneuvers, reversing, hill control, or rebuilding road confidence.',
    inclusions: [
      '10 Hours of 1-on-1 Practical Wheel Training',
      'Choice of Manual or Automatic Dual-Control Car',
      'Parking & Reverse Maneuver Precision Clinic',
      'Dedicated Certified Driving Instructor',
      'Flexible Weekend or Evening Slots'
    ],
    exclusions: ['DVLA License Processing', 'Eye Testing'],
    recommendedFor: 'Licensed drivers needing a confidence boost'
  },
  {
    id: 'pkg-standard',
    name: 'Standard Driver Foundation',
    badge: 'Popular',
    price: 1850,
    period: '3–4 Weeks Course',
    isFeatured: true,
    description: 'Our core comprehensive curriculum covering rigorous theory, eye test, and intensive road mastery.',
    inclusions: [
      '20 Hours Live Zoom & Physical Theory Lectures',
      '20 Hours Hands-on Practical Lessons',
      'Certified In-House Medical Eye Examination',
      'Complete Highway Code & Safety Manual Provided',
      'DVLA Written Mock Examination Sessions',
      'Pick-up & Drop-off at designated regional transit points'
    ],
    exclusions: ['Final DVLA licensing fee (billed at cost)'],
    recommendedFor: 'New learners seeking safe driving competency'
  },
  {
    id: 'pkg-executive',
    name: 'Executive All-Inclusive & License',
    badge: 'Zero Stress',
    price: 2950,
    period: '4–6 Weeks Turnkey',
    description: 'Complete hands-off peace of mind. Every single requirement, training hour, and DVLA licensing step handled.',
    inclusions: [
      '24 Hours Hands-on Dual-Control Car Training',
      'Unlimited Live Zoom Theory & Weekend Clinics',
      'Certified Medical Eye Testing & Certification',
      'All DVLA Computerized Examination Registration Fees',
      'DVLA Practical Driving Road Test Scheduling & Car Rental for Test',
      'Official DVLA Driver\'s License Issuance Facilitation',
      'Priority Scheduling & Flexible One-on-One VIP Trainer',
      'Student Portal VIP Access with full lesson recordings'
    ],
    recommendedFor: 'Busy executives, university students & professionals'
  },
  {
    id: 'pkg-corporate',
    name: 'Corporate Fleet & Defensive Driving',
    price: 4500,
    period: 'Custom Corporate Cohort',
    description: 'Tailored for corporate staff, company drivers, transport organizations, and institutional fleets.',
    inclusions: [
      'Defensive Driving & Hazard Perception Audit',
      'Fuel Efficiency & Eco-Driving Protocols',
      'Pre-Trip Vehicle Safety & Maintenance Auditing',
      'Driver Behavioral Evaluation & Risk Profiling',
      'Comprehensive Corporate Driver Evaluation Report',
      'Emergency First-Response Protocols'
    ],
    recommendedFor: 'Mining, NGO, logistics, and corporate transport fleets'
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
    comment: 'Rehotech made passing the DVLA test so seamless! The dual-control cars are brand new and spotless. My instructor Mr. Mensah was extraordinarily patient and taught me defensive tricks I use every single day.',
    courseTaken: 'New Licenses and Training'
  },
  {
    id: 'test-2',
    name: 'Abena Osei',
    location: 'Ahodwo, Kumasi',
    role: 'Entrepreneur',
    rating: 5,
    date: '1 month ago',
    comment: 'The Zoom theory sessions were a game changer for my busy schedule. I attended lectures in the evening after work, and did my practicals on Saturday mornings. Passed both tests on my first attempt!',
    courseTaken: 'Executive All-Inclusive'
  },
  {
    id: 'test-3',
    name: 'Dr. Grace Addo',
    location: 'Airport Residential, Accra',
    role: 'Medical Officer',
    rating: 5,
    date: '3 weeks ago',
    comment: 'I hadn\'t driven in 4 years after relocating back to Ghana. The Polish Up course completely removed my fear of Accra roundabouts and heavy traffic. Highly professional, disciplined organization!',
    courseTaken: 'Polish Up Course'
  },
  {
    id: 'test-4',
    name: 'Emmanuel Mensah',
    location: 'UPSA Enclave, Accra',
    role: 'Graduate Student',
    rating: 5,
    date: 'Just recently',
    comment: 'Transparency in pricing is what won me over. No surprise fees, no hidden charges. Paying via MTN MoMo was super smooth, and the student portal kept all my timetable updates right on my phone.',
    courseTaken: 'Standard Driver Foundation'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Licensing',
    question: 'Is Rehotech Driving School DVLA-accredited?',
    answer: 'Yes! Rehotech Driving School operates in strict compliance with the Driver and Vehicle Licensing Authority (DVLA) regulations of Ghana. All our curricula, instructors, and examination processes meet or exceed national standards.'
  },
  {
    id: 'faq-2',
    category: 'Lessons',
    question: 'How are the Zoom theory classes structured?',
    answer: 'Our theory program includes interactive digital classrooms delivered via Zoom, allowing learners to participate from home or office. Sessions cover the Ghana Highway Code, road signs, defensive principles, and DVLA test preparation, followed by question-and-answer periods.'
  },
  {
    id: 'faq-3',
    category: 'Enrolment',
    question: 'What documents are required to register for driver training?',
    answer: 'You will need: (1) A valid Ghana Card or Passport, (2) Two recent passport-sized photographs, and (3) You must be at least 18 years of age. Eye testing is conducted directly through our accredited medical partner.'
  },
  {
    id: 'faq-4',
    category: 'Payment',
    question: 'Which payment methods do you accept?',
    answer: 'We accept instant Mobile Money payments (MTN MoMo, Telecel Cash, and AT Money) as well as direct bank transfers and on-site payments. Flexible installment plans (up to 2 or 3 installments) are available for all standard packages.'
  },
  {
    id: 'faq-5',
    category: 'Lessons',
    question: 'Can I choose between automatic and manual transmission cars?',
    answer: 'Yes. Our training fleet features both modern manual transmission and automatic transmission vehicles equipped with dual-control safety pedals for maximum learner confidence.'
  },
  {
    id: 'faq-6',
    category: 'Licensing',
    question: 'How long does it take from enrollment to getting my license?',
    answer: 'For regular courses, the process typically takes 4 to 6 weeks depending on your availability for on-wheel lessons and the scheduled DVLA exam date. Accelerated tracks can be completed in 2 to 3 weeks.'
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
  courseEnrolled: 'New Licenses and Training',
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
  mockTestStatus: 'Passed (94%)'
};

