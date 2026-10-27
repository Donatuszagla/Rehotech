import { gql } from '@apollo/client';

export const SUBMIT_ENROLLMENT = gql`
  mutation SubmitEnrollment($input: EnrollmentInput!) {
    submitEnrollment(input: $input) {
      success
      referenceCode
      message
      studentId
      amountDue
      currency
    }
  }
`;

export const SUBMIT_CONTACT_ENQUIRY = gql`
  mutation SubmitContactEnquiry($input: ContactInput!) {
    submitContactEnquiry(input: $input) {
      success
      message
      ticketId
    }
  }
`;

export const STUDENT_LOGIN = gql`
  mutation StudentLogin($studentId: String!, $phoneOrPin: String!) {
    studentLogin(studentId: $studentId, phoneOrPin: $phoneOrPin) {
      success
      token
      student {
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
      message
    }
  }
`;

export const UPLOAD_EYE_TEST = gql`
  mutation UploadEyeTest($studentId: String!, $eyeTestUrl: String!) {
    uploadEyeTest(studentId: $studentId, eyeTestUrl: $eyeTestUrl) {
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

export const CONFIRM_PAYMENT = gql`
  mutation ConfirmPayment($studentId: String!, $referenceCode: String!, $paystackRef: String!) {
    confirmPayment(studentId: $studentId, referenceCode: $referenceCode, paystackRef: $paystackRef) {
      success
      studentId
      referenceCode
      message
      smsStatus
      emailStatus
      tempPin
    }
  }
`;

export const SUBMIT_INSTITUTION_ENROLLMENT = gql`
  mutation SubmitInstitutionEnrollment($input: InstitutionEnrollmentInput!) {
    submitInstitutionEnrollment(input: $input) {
      success
      applicationNumber
      referenceCode
      message
      traineeCount
      subtotal
      discountPercentage
      discountAmount
      totalAmountDue
      currency
      createdStudentIds
    }
  }
`;

export const CONFIRM_INSTITUTION_PAYMENT = gql`
  mutation ConfirmInstitutionPayment(
    $applicationNumber: String!
    $referenceCode: String!
    $paystackRef: String!
  ) {
    confirmInstitutionPayment(
      applicationNumber: $applicationNumber
      referenceCode: $referenceCode
      paystackRef: $paystackRef
    ) {
      success
      applicationNumber
      referenceCode
      message
      paymentStatus
      smsStatus
      emailStatus
    }
  }
`;


