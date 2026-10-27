import { gql } from '@apollo/client';

export const ADMIN_LOGIN = gql`
  mutation AdminLogin($email: String!, $password: String!) {
    adminLogin(email: $email, password: $password) {
      success
      token
      message
      admin {
        id
        name
        email
        role
        phone
        avatarUrl
        isActive
      }
    }
  }
`;

export const ADMIN_DASHBOARD_STATS = gql`
  query AdminDashboardStats {
    adminDashboardStats {
      totalStudents
      activeStudents
      completedStudents
      paidStudents
      pendingPayments
      openEnquiries
      totalCourses
      stageBreakdown {
        stage1
        stage2
        stage3
        stage4
        stage5
        stage6
      }
    }
  }
`;

export const ADMIN_LIST_STUDENTS = gql`
  query AdminListStudents($search: String, $stage: Int, $status: String, $paymentStatus: String) {
    adminListStudents(search: $search, stage: $stage, status: $status, paymentStatus: $paymentStatus) {
      id
      studentId
      fullName
      email
      phone
      whatsappNumber
      dateOfBirth
      gender
      location
      idType
      idNumber
      emergencyContactName
      emergencyContactPhone
      courseEnrolled
      packageEnrolled
      registrationDate
      status
      completedStages
      theoryExamScore
      mockTestStatus
      paymentStatus
      sponsorType
      companyName
      institutionApplicationId
      eyeTestUrl
      eyeTestStatus
      eyeTestDate
      eyeTestNotes
      dvlaTestStatus
      dvlaTestDate
      nextLesson {
        title
        date
        time
        instructor
        type
        linkOrLocation
        videoUrl
        hasLiveQA
      }
    }
  }
`;

export const ADMIN_GET_STUDENT = gql`
  query AdminGetStudent($studentId: String!) {
    adminGetStudent(studentId: $studentId) {
      id
      studentId
      fullName
      email
      phone
      whatsappNumber
      dateOfBirth
      gender
      location
      idType
      idNumber
      idExpiry
      emergencyContactName
      emergencyContactRelation
      emergencyContactPhone
      passportPhotoUrl
      courseEnrolled
      packageEnrolled
      registrationDate
      status
      completedStages
      theoryExamScore
      mockTestStatus
      paymentStatus
      eyeTestUrl
      eyeTestStatus
      eyeTestDate
      eyeTestNotes
      dvlaTestStatus
      dvlaTestDate
      nextLesson {
        title
        date
        time
        instructor
        type
        linkOrLocation
        videoUrl
        hasLiveQA
      }
    }
  }
`;

export const ADMIN_UPDATE_STUDENT_PROGRESS = gql`
  mutation AdminUpdateStudentProgress(
    $studentId: String!
    $stage: Int
    $status: String
    $theoryExamScore: Int
    $mockTestStatus: String
    $paymentStatus: String
    $eyeTestStatus: String
    $dvlaTestStatus: String
  ) {
    adminUpdateStudentProgress(
      studentId: $studentId
      stage: $stage
      status: $status
      theoryExamScore: $theoryExamScore
      mockTestStatus: $mockTestStatus
      paymentStatus: $paymentStatus
      eyeTestStatus: $eyeTestStatus
      dvlaTestStatus: $dvlaTestStatus
    ) {
      id
      studentId
      fullName
      completedStages
      status
      theoryExamScore
      mockTestStatus
      paymentStatus
      eyeTestStatus
      dvlaTestStatus
    }
  }
`;

export const ADMIN_VERIFY_EYE_TEST = gql`
  mutation AdminVerifyEyeTest($studentId: String!, $status: String!, $notes: String) {
    adminVerifyEyeTest(studentId: $studentId, status: $status, notes: $notes) {
      id
      studentId
      fullName
      completedStages
      eyeTestUrl
      eyeTestStatus
      eyeTestDate
      eyeTestNotes
    }
  }
`;

export const ADMIN_UPDATE_LESSON = gql`
  mutation AdminUpdateLesson(
    $studentId: String!
    $title: String!
    $date: String!
    $time: String!
    $instructor: String!
    $type: String!
    $linkOrLocation: String!
    $videoUrl: String
    $hasLiveQA: Boolean
  ) {
    adminUpdateLesson(
      studentId: $studentId
      title: $title
      date: $date
      time: $time
      instructor: $instructor
      type: $type
      linkOrLocation: $linkOrLocation
      videoUrl: $videoUrl
      hasLiveQA: $hasLiveQA
    ) {
      id
      studentId
      nextLesson {
        title
        date
        time
        instructor
        type
        linkOrLocation
        videoUrl
        hasLiveQA
      }
    }
  }
`;

export const ADMIN_GET_ENQUIRIES = gql`
  query AdminGetEnquiries {
    contactEnquiries {
      id
      ticketId
      name
      email
      phone
      division
      subject
      message
      status
      createdAt
    }
  }
`;

export const ADMIN_UPDATE_ENQUIRY_STATUS = gql`
  mutation AdminUpdateEnquiryStatus($ticketId: String!, $status: String!) {
    adminUpdateEnquiryStatus(ticketId: $ticketId, status: $status) {
      id
      ticketId
      status
    }
  }
`;

export const ADMIN_GET_COURSES_PACKAGES = gql`
  query AdminGetCoursesPackages {
    courses {
      id
      code
      title
      slug
      category
      duration
      theoryHours
      practicalHours
      price
      isPopular
      summary
    }
    packages {
      id
      name
      badge
      price
      period
      description
      recommendedFor
      isFeatured
    }
    faqs {
      id
      category
      question
      answer
    }
  }
`;

export const ADMIN_UPDATE_COURSE_PRICE = gql`
  mutation AdminUpdateCoursePrice($courseId: String!, $price: Float!) {
    adminUpdateCoursePrice(courseId: $courseId, price: $price) {
      id
      title
      price
    }
  }
`;

export const ADMIN_UPDATE_PACKAGE_PRICE = gql`
  mutation AdminUpdatePackagePrice($packageId: String!, $price: Float!) {
    adminUpdatePackagePrice(packageId: $packageId, price: $price) {
      id
      name
      price
    }
  }
`;
