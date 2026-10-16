export const typeDefs = `#graphql
  type CompanyInfo {
    name: String!
    tagline: String!
    founderCeo: String!
    headquarters: String!
    accraLocation: String!
    phone: String!
    phoneIntl: String!
    whatsapp: String!
    email: String!
    profile: String
    mission: String
  }

  type Division {
    id: ID!
    name: String!
    slug: String!
    tagline: String!
    shortDescription: String!
    fullDescription: String!
    accentColor: String!
    iconName: String!
    status: String!
    features: [String!]!
  }

  type Course {
    id: ID!
    code: String!
    title: String!
    slug: String!
    category: String!
    duration: String!
    theoryHours: String!
    practicalHours: String!
    price: Float
    isPopular: Boolean
    summary: String!
    description: String!
    curriculum: [String!]!
    prerequisites: [String!]!
    certification: String!
  }

  type PackageTier {
    id: ID!
    name: String!
    badge: String
    price: Float!
    period: String!
    description: String!
    inclusions: [String!]!
    exclusions: [String!]
    recommendedFor: String!
    isFeatured: Boolean
  }

  type Testimonial {
    id: ID!
    name: String!
    location: String!
    role: String!
    rating: Int!
    date: String!
    comment: String!
    courseTaken: String!
    avatarUrl: String
  }

  type FAQItem {
    id: ID!
    category: String!
    question: String!
    answer: String!
  }

  type NextLesson {
    title: String!
    date: String!
    time: String!
    instructor: String!
    type: String!
    linkOrLocation: String!
    videoUrl: String
    hasLiveQA: Boolean
  }

  type StudentProfile {
    id: ID!
    studentId: String!
    fullName: String!
    email: String!
    phone: String!
    whatsappNumber: String
    dateOfBirth: String
    gender: String
    location: String
    # ID Document
    idType: String
    idNumber: String
    idExpiry: String
    # Emergency Contact
    emergencyContactName: String
    emergencyContactRelation: String
    emergencyContactPhone: String
    # Photo
    passportPhotoUrl: String
    # Academic
    courseEnrolled: String!
    packageEnrolled: String!
    registrationDate: String!
    status: String!
    completedStages: Int!
    theoryExamScore: Int
    mockTestStatus: String
    paymentStatus: String
    nextLesson: NextLesson!
  }

  input EnrollmentInput {
    fullName: String!
    email: String!
    phone: String!
    whatsappNumber: String
    dateOfBirth: String
    gender: String
    location: String
    # Identity Document
    idType: String
    idNumber: String
    idExpiry: String
    # Emergency Contact
    emergencyContactName: String
    emergencyContactRelation: String
    emergencyContactPhone: String
    # Photo
    passportPhotoUrl: String
    # Course & Schedule
    courseId: String!
    packageId: String!
    transmission: String
    preferredTime: String
    # Payment
    paymentMethod: String
    momoNumber: String
  }

  type EnrollmentResponse {
    success: Boolean!
    referenceCode: String!
    message: String!
    studentId: String!
    amountDue: Float!
    currency: String!
  }

  input ContactInput {
    name: String!
    email: String!
    phone: String!
    division: String!
    subject: String
    message: String!
  }

  type ContactResponse {
    success: Boolean!
    message: String!
    ticketId: String!
  }

  type LoginResponse {
    success: Boolean!
    token: String
    student: StudentProfile
    message: String!
  }

  type ContactEnquiryItem {
    id: ID!
    ticketId: String!
    name: String!
    email: String!
    phone: String!
    division: String!
    subject: String
    message: String!
    status: String!
    createdAt: String
  }

  type Query {
    company: CompanyInfo!
    divisions: [Division!]!
    division(slug: String!): Division
    courses: [Course!]!
    course(slug: String!): Course
    packages: [PackageTier!]!
    testimonials: [Testimonial!]!
    faqs: [FAQItem!]!
    studentProfile(studentId: String!): StudentProfile
    students: [StudentProfile!]!
    contactEnquiries: [ContactEnquiryItem!]!
  }

  type PaymentConfirmation {
    success: Boolean!
    studentId: String!
    referenceCode: String!
    message: String!
    smsStatus: String!
    emailStatus: String!
    tempPin: String
  }

  type Mutation {
    submitEnrollment(input: EnrollmentInput!): EnrollmentResponse!
    submitContactEnquiry(input: ContactInput!): ContactResponse!
    studentLogin(studentId: String!, phoneOrPin: String!): LoginResponse!
    updateStudentStage(studentId: String!, stage: Int!): StudentProfile
    rescheduleLesson(studentId: String!, date: String!, time: String!): StudentProfile
    confirmPayment(studentId: String!, referenceCode: String!, paystackRef: String!): PaymentConfirmation!
  }
`;
