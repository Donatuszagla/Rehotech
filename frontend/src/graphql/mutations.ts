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
        nextLesson {
          title
          date
          time
          instructor
          type
          linkOrLocation
        }
      }
      message
    }
  }
`;
