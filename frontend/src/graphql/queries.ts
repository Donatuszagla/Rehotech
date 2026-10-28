import { gql } from '@apollo/client';

export const GET_COMPANY_INFO = gql`
  query GetCompanyInfo {
    company {
      name
      tagline
      founderCeo
      headquarters
      accraLocation
      phone
      phoneIntl
      whatsapp
      email
    }
  }
`;

export const GET_DIVISIONS = gql`
  query GetDivisions {
    divisions {
      id
      name
      slug
      tagline
      shortDescription
      fullDescription
      accentColor
      iconName
      status
      features
    }
  }
`;

export const GET_DIVISION_BY_SLUG = gql`
  query GetDivisionBySlug($slug: String!) {
    division(slug: $slug) {
      id
      name
      slug
      tagline
      shortDescription
      fullDescription
      accentColor
      iconName
      status
      features
    }
  }
`;

export const GET_COURSES = gql`
  query GetCourses {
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
      description
      curriculum
      prerequisites
      certification
    }
  }
`;

export const GET_PACKAGES = gql`
  query GetPackages {
    packages {
      id
      name
      badge
      price
      period
      description
      inclusions
      exclusions
      recommendedFor
      isFeatured
    }
  }
`;

export const GET_TESTIMONIALS = gql`
  query GetTestimonials {
    testimonials {
      id
      name
      location
      role
      rating
      date
      comment
      courseTaken
      avatarUrl
    }
  }
`;

export const GET_FAQS = gql`
  query GetFAQs {
    faqs {
      id
      category
      question
      answer
    }
  }
`;

export const GET_STUDENT_PROFILE = gql`
  query GetStudentProfile($studentId: String!) {
    studentProfile(studentId: $studentId) {
      id
      studentId
      fullName
      email
      phone
      idType
      idNumber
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

export const GET_INSTITUTION_APPLICATION = gql`
  query GetInstitutionApplication($applicationNumber: String!) {
    institutionApplication(applicationNumber: $applicationNumber) {
      id
      applicationNumber
      companyName
      contactPerson
      email
      phone
      whatsappNumber
      tinNumber
      campus
      trainingLocationPreference
      trainees {
        fullName
        email
        phone
        packageId
        packageName
        courseId
        courseName
        transmission
        drivingExperience
        preferredTrainingType
        basePrice
        studentId
      }
      traineeCount
      subtotal
      discountPercentage
      discountAmount
      totalAmountDue
      currency
      paymentMethod
      paymentStatus
      paystackReference
      notes
      registrationDate
      createdAt
    }
  }
`;

export const ADMIN_GET_INSTITUTION_APPLICATIONS = gql`
  query AdminGetInstitutionApplications($search: String, $status: String) {
    adminListInstitutionApplications(search: $search, status: $status) {
      id
      applicationNumber
      companyName
      contactPerson
      email
      phone
      campus
      traineeCount
      subtotal
      discountPercentage
      discountAmount
      totalAmountDue
      paymentStatus
      paymentMethod
      registrationDate
      trainees {
        fullName
        packageName
        studentId
        drivingExperience
        preferredTrainingType
      }
    }
  }
`;

