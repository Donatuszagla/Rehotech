import {
  ApolloClient,
  InMemoryCache,
  ApolloLink,
  Observable,
  Operation,
  FetchResult,
  createHttpLink,
} from '@apollo/client';
import {
  DIVISIONS_DATA,
  COURSES_DATA,
  PACKAGES_DATA,
  TESTIMONIALS_DATA,
  FAQ_DATA,
  INITIAL_STUDENT_PROFILE,
  StudentProfile,
} from './mockData';

// In-memory reactive state for student enrollments and enquiries
let registeredStudents: Record<string, StudentProfile> = {
  'REHO-2026-049': INITIAL_STUDENT_PROFILE,
};

let enquiryCounter = 101;
let registrationCounter = 50;

/**
 * Custom Mock Link simulating an advanced GraphQL backend.
 * Provides live interactive state, realistic network simulation, and seamless fallback.
 */
const mockLink = new ApolloLink((operation: Operation) => {
  return new Observable<FetchResult>((observer) => {
    const timer = setTimeout(() => {
      const opName = operation.operationName;
      const vars = operation.variables || {};

      try {
        switch (opName) {
          case 'GetCompanyInfo':
            observer.next({
              data: {
                company: {
                  name: 'Rehotech Ghana Limited',
                  tagline: 'Professional Services · Specialised Driver Training · Fleet & Mining Support',
                  founderCeo: 'Mr. Stephen Otoo',
                  headquarters: 'Kumasi, Ashanti Region, Ghana',
                  accraLocation: 'East Legon / UPSA Road, Greater Accra, Ghana',
                  phone: '024 374 4631',
                  phoneIntl: '+233 24 374 4631',
                  whatsapp: '233243744631',
                  email: 'info@rehotechgh.com',
                },
              },
            });
            break;

          case 'GetDivisions':
            observer.next({
              data: {
                divisions: DIVISIONS_DATA,
              },
            });
            break;

          case 'GetDivisionBySlug': {
            const found = DIVISIONS_DATA.find((d) => d.slug === vars.slug) || DIVISIONS_DATA[0];
            observer.next({
              data: {
                division: found,
              },
            });
            break;
          }

          case 'GetCourses':
            observer.next({
              data: {
                courses: COURSES_DATA,
              },
            });
            break;

          case 'GetPackages':
            observer.next({
              data: {
                packages: PACKAGES_DATA,
              },
            });
            break;

          case 'GetTestimonials':
            observer.next({
              data: {
                testimonials: TESTIMONIALS_DATA,
              },
            });
            break;

          case 'GetFAQs':
            observer.next({
              data: {
                faqs: FAQ_DATA,
              },
            });
            break;

          case 'GetStudentProfile': {
            const student =
              registeredStudents[vars.studentId] ||
              registeredStudents['REHO-2026-049'];
            observer.next({
              data: {
                studentProfile: student,
              },
            });
            break;
          }

          case 'SubmitEnrollment': {
            registrationCounter++;
            const newStudentId = `REHO-2026-0${registrationCounter}`;
            const pkg = PACKAGES_DATA.find((p) => p.id === vars.input?.packageId) || PACKAGES_DATA[1];
            const course = COURSES_DATA.find((c) => c.id === vars.input?.courseId) || COURSES_DATA[0];

            const newProfile: StudentProfile = {
              id: `stu-${Date.now()}`,
              studentId: newStudentId,
              fullName: vars.input?.fullName || 'Valued Learner',
              email: vars.input?.email || 'learner@rehotechgh.com',
              phone: vars.input?.phone || '024 374 4631',
              idType: vars.input?.idType || 'Ghana Card',
              idNumber: vars.input?.idNumber || '',
              emergencyContactName: vars.input?.emergencyContactName || '',
              emergencyContactRelation: vars.input?.emergencyContactRelation || '',
              emergencyContactPhone: vars.input?.emergencyContactPhone || '',
              courseEnrolled: course.title,
              packageEnrolled: pkg.name,
              registrationDate: 'Today',
              status: 'In Progress',
              completedStages: 1,
              nextLesson: {
                title: 'Introduction to Vehicle Controls & Road Signs',
                date: 'Next Saturday',
                time: '09:00 AM - 11:00 AM',
                instructor: 'Assigned Senior Instructor',
                type: 'Theory (Zoom)',
                linkOrLocation: 'https://zoom.us/j/rehotech-theory-classroom',
              },
              theoryExamScore: 0,
              mockTestStatus: 'Scheduled',
            };

            registeredStudents[newStudentId] = newProfile;

            observer.next({
              data: {
                submitEnrollment: {
                  success: true,
                  referenceCode: `REF-REHO-${Math.floor(100000 + Math.random() * 900000)}`,
                  message: 'Your registration was successfully processed! An official confirmation SMS and email have been dispatched.',
                  studentId: newStudentId,
                  amountDue: pkg.price,
                  currency: 'GHS',
                },
              },
            });
            break;
          }

          case 'SubmitContactEnquiry': {
            enquiryCounter++;
            observer.next({
              data: {
                submitContactEnquiry: {
                  success: true,
                  message: 'Thank you for contacting Rehotech Ghana Limited. Our client services desk will respond within 4 business hours.',
                  ticketId: `TICK-2026-${enquiryCounter}`,
                },
              },
            });
            break;
          }

          case 'StudentLogin': {
            const sId = vars.studentId?.trim().toUpperCase();
            const student = registeredStudents[sId] || (sId === 'REHO-2026-049' ? INITIAL_STUDENT_PROFILE : null);

            if (student) {
              observer.next({
                data: {
                  studentLogin: {
                    success: true,
                    token: `auth-token-${Date.now()}`,
                    student,
                    message: `Welcome back, ${student.fullName}!`,
                  },
                },
              });
            } else {
              observer.next({
                data: {
                  studentLogin: {
                    success: false,
                    token: null,
                    student: null,
                    message: 'Student ID not recognized. Try "REHO-2026-049" or complete your registration.',
                  },
                },
              });
            }
            break;
          }

          default:
            observer.next({
              data: {},
            });
            break;
        }

        observer.complete();
      } catch (err) {
        observer.error(err);
      }
    }, 200); // 200ms realistic network response delay

    return () => clearTimeout(timer);
  });
});

const isMocksEnabled = import.meta.env.VITE_GRAPHQL_ENABLE_MOCKS === 'true';
const graphqlEndpoint = import.meta.env.VITE_GRAPHQL_ENDPOINT || 'http://localhost:4000/graphql';

const httpLink = createHttpLink({
  uri: graphqlEndpoint,
});

export const apolloClient = new ApolloClient({
  link: isMocksEnabled ? mockLink : httpLink,
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          divisions: {
            merge: false,
          },
          courses: {
            merge: false,
          },
          packages: {
            merge: false,
          },
        },
      },
    },
  }),
});
