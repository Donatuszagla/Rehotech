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
    sponsorType: String
    companyName: String
    institutionApplicationId: String
    # Eye Test Verification
    eyeTestUrl: String
    eyeTestStatus: String
    eyeTestDate: String
    eyeTestNotes: String
    # Official DVLA Road Test Stage
    dvlaTestStatus: String
    dvlaTestDate: String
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

  type InstitutionTrainee {
    fullName: String!
    email: String
    phone: String
    packageId: String!
    packageName: String!
    courseId: String!
    courseName: String!
    transmission: String
    drivingExperience: String
    preferredTrainingType: String
    basePrice: Float!
    studentId: String
  }

  input InstitutionTraineeInput {
    fullName: String!
    email: String
    phone: String
    packageId: String!
    packageName: String
    courseId: String
    courseName: String
    transmission: String
    drivingExperience: String
    preferredTrainingType: String
  }

  type InstitutionApplication {
    id: ID!
    applicationNumber: String!
    companyName: String!
    contactPerson: String!
    email: String!
    phone: String!
    whatsappNumber: String
    tinNumber: String
    campus: String!
    trainingLocationPreference: String
    trainees: [InstitutionTrainee!]!
    traineeCount: Int!
    subtotal: Float!
    discountPercentage: Float!
    discountAmount: Float!
    totalAmountDue: Float!
    currency: String!
    paymentMethod: String!
    paymentStatus: String!
    paystackReference: String
    notes: String
    registrationDate: String!
    createdAt: String
  }

  input InstitutionEnrollmentInput {
    companyName: String!
    contactPerson: String!
    email: String!
    phone: String!
    whatsappNumber: String
    tinNumber: String
    campus: String!
    trainingLocationPreference: String
    paymentMethod: String
    notes: String
    trainees: [InstitutionTraineeInput!]!
  }

  type InstitutionEnrollmentResponse {
    success: Boolean!
    applicationNumber: String!
    referenceCode: String!
    message: String!
    traineeCount: Int!
    subtotal: Float!
    discountPercentage: Float!
    discountAmount: Float!
    totalAmountDue: Float!
    currency: String!
    createdStudentIds: [String!]
  }

  type InstitutionPaymentConfirmation {
    success: Boolean!
    applicationNumber: String!
    referenceCode: String!
    message: String!
    paymentStatus: String!
    smsStatus: String!
    emailStatus: String!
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

  enum AdminRole {
    SUPER_ADMIN
    INSTRUCTOR
    FRONT_DESK
  }

  type AdminUser {
    id: ID!
    name: String!
    email: String!
    role: AdminRole!
    phone: String
    avatarUrl: String
    isActive: Boolean!
  }

  type AdminAuthPayload {
    success: Boolean!
    token: String
    admin: AdminUser
    message: String!
  }

  type StageBreakdown {
    stage1: Int!
    stage2: Int!
    stage3: Int!
    stage4: Int!
    stage5: Int!
    stage6: Int!
  }

  type AdminDashboardStats {
    totalStudents: Int!
    activeStudents: Int!
    completedStudents: Int!
    paidStudents: Int!
    pendingPayments: Int!
    openEnquiries: Int!
    totalCourses: Int!
    stageBreakdown: StageBreakdown!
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
    adminDashboardStats: AdminDashboardStats!
    adminListStudents(search: String, stage: Int, status: String, paymentStatus: String): [StudentProfile!]!
    adminGetStudent(studentId: String!): StudentProfile
    adminListAdmins: [AdminUser!]!
    institutionApplication(applicationNumber: String!): InstitutionApplication
    adminListInstitutionApplications(search: String, status: String): [InstitutionApplication!]!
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
    submitInstitutionEnrollment(input: InstitutionEnrollmentInput!): InstitutionEnrollmentResponse!
    submitContactEnquiry(input: ContactInput!): ContactResponse!
    studentLogin(studentId: String!, phoneOrPin: String!): LoginResponse!
    updateStudentStage(studentId: String!, stage: Int!): StudentProfile
    uploadEyeTest(studentId: String!, eyeTestUrl: String!): StudentProfile!
    rescheduleLesson(studentId: String!, date: String!, time: String!): StudentProfile
    confirmPayment(studentId: String!, referenceCode: String!, paystackRef: String!): PaymentConfirmation!
    confirmInstitutionPayment(applicationNumber: String!, referenceCode: String!, paystackRef: String!): InstitutionPaymentConfirmation!
    
    # Admin Back-Office Operations
    adminLogin(email: String!, password: String!): AdminAuthPayload!
    adminUpdateStudentProgress(
      studentId: String!
      stage: Int
      status: String
      theoryExamScore: Int
      mockTestStatus: String
      paymentStatus: String
      eyeTestStatus: String
      dvlaTestStatus: String
    ): StudentProfile!
    adminVerifyEyeTest(studentId: String!, status: String!, notes: String): StudentProfile!
    adminUpdateLesson(
      studentId: String!
      title: String!
      date: String!
      time: String!
      instructor: String!
      type: String!
      linkOrLocation: String!
      videoUrl: String
      hasLiveQA: Boolean
    ): StudentProfile!
    adminUpdateEnquiryStatus(ticketId: String!, status: String!): ContactEnquiryItem!
    adminUpdateCoursePrice(courseId: String!, price: Float!): Course!
    adminUpdatePackagePrice(packageId: String!, price: Float!): PackageTier!
  }
`;
