import React, { useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useMutation, useQuery } from '@apollo/client';
import { SUBMIT_ENROLLMENT } from '../../graphql/mutations';
import { GET_COURSES, GET_PACKAGES } from '../../graphql/queries';
import { COURSES_DATA, PACKAGES_DATA, Course, PackageTier } from '../../graphql/mockData';
import {
  FaCheckCircle,
  FaUpload,
  FaTrash,
  FaPhoneAlt,
  FaExclamationCircle,
  FaCheck,
  FaIdCard,
  FaUserShield,
} from 'react-icons/fa';

export const RegisterPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { data: coursesData } = useQuery(GET_COURSES);
  const { data: packagesData } = useQuery(GET_PACKAGES);

  const coursesList = coursesData?.courses || COURSES_DATA;
  const packagesList = packagesData?.packages || PACKAGES_DATA;

  const preSelectedCourse = searchParams.get('course') || (coursesList[0]?.id || 'course-new-full');
  const preSelectedPkg = searchParams.get('package') || (packagesList[1]?.id || 'pkg-standard');

  // ── Form State ─────────────────────────────────────────────────────────
  const [formData, setFormData] = useState({
    // 1. Personal Details
    fullName: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    dateOfBirth: '',
    gender: 'Male',
    location: 'Accra (East Legon / UPSA)',

    // 2. ID Information (Ghana Card / Passport)
    idType: 'Ghana Card',
    idNumber: '',
    idExpiry: '',

    // 3. Emergency Contact Person
    emergencyContactName: '',
    emergencyContactRelation: '',
    emergencyContactPhone: '',

    // 4. Course & Schedule
    courseId: preSelectedCourse,
    packageId: preSelectedPkg,
    transmission: 'Automatic Transmission',
    preferredTime: 'Weekend Cohort (Saturdays & Sundays)',

    // 5. Payment
    paymentMethod: 'MTN Mobile Money',
    momoNumber: '',
  });

  // ── Custom Validation State ────────────────────────────────────────────
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // ── Passport Photo State ───────────────────────────────────────────────
  const [passportPhoto, setPassportPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const [submitEnrollment, { loading }] = useMutation(SUBMIT_ENROLLMENT);
  const [submissionResult, setSubmissionResult] = useState<{
    referenceCode: string;
    studentId: string;
    amountDue: number;
    message: string;
  } | null>(null);

  const selectedCourse = COURSES_DATA.find((c) => c.id === formData.courseId) || COURSES_DATA[0];
  const selectedPackage = PACKAGES_DATA.find((p) => p.id === formData.packageId) || PACKAGES_DATA[1];

  // ── Ghana Phone & Card Helper Regexes ──────────────────────────────────
  const ghanaPhoneRegex = /^(?:\+233|0)[235][0-9]{8}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const ghanaCardRegex = /^GHA-\d{9}-\d$/i;
  const passportRegex = /^[A-Za-z][0-9]{7,8}$/;

  // ── Single Field Custom Validator ──────────────────────────────────────
  const validateField = (name: string, value: string, currentForm = formData): string => {
    switch (name) {
      case 'fullName': {
        const trimmed = value.trim();
        if (!trimmed) return 'Full name is required as shown on your official ID.';
        if (trimmed.length < 3) return 'Full name must be at least 3 characters.';
        if (!/^[a-zA-Z\s'-]+$/.test(trimmed)) return 'Name should only contain letters, spaces, or hyphens.';
        if (trimmed.split(/\s+/).length < 2) return 'Please enter both your first name and surname.';
        return '';
      }

      case 'phone': {
        const cleaned = value.replace(/[\s-]/g, '');
        if (!cleaned) return 'Phone number is required for SMS and call booking.';
        if (!ghanaPhoneRegex.test(cleaned)) {
          return 'Enter a valid 10-digit Ghana phone number (e.g. 024 123 4567 or +233 24 123 4567).';
        }
        return '';
      }

      case 'whatsappNumber': {
        const cleaned = value.replace(/[\s-]/g, '');
        if (!cleaned) return ''; // Optional
        if (!ghanaPhoneRegex.test(cleaned)) {
          return 'Enter a valid WhatsApp phone number (e.g. 024 123 4567).';
        }
        return '';
      }

      case 'email': {
        const trimmed = value.trim();
        if (!trimmed) return 'Email address is required for official receipts and Zoom links.';
        if (!emailRegex.test(trimmed)) {
          return 'Enter a valid email address (e.g. yourname@gmail.com).';
        }
        return '';
      }

      case 'dateOfBirth': {
        if (!value) return 'Date of birth is required.';
        const birthDate = new Date(value);
        const today = new Date();
        if (isNaN(birthDate.getTime())) return 'Please enter a valid date.';
        if (birthDate > today) return 'Date of birth cannot be in the future.';

        // Calculate age
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }

        if (age < 18) {
          return `You must be at least 18 years old for a driver’s license (Current age: ${age} years).`;
        }
        if (age > 95) return 'Please verify your date of birth.';
        return '';
      }

      case 'idNumber': {
        const trimmed = value.trim().toUpperCase();
        if (!trimmed) return 'ID number is required for DVLA biometric clearance.';
        if (currentForm.idType === 'Ghana Card') {
          if (!ghanaCardRegex.test(trimmed)) {
            return 'Ghana Card format must be GHA-XXXXXXXXX-X (e.g. GHA-712345678-9).';
          }
        } else if (currentForm.idType === 'Passport') {
          if (!passportRegex.test(trimmed)) {
            return 'Passport number must start with a letter followed by 7-8 digits (e.g. G1234567).';
          }
        }
        return '';
      }

      case 'idExpiry': {
        if (!value) return ''; // Optional
        const expiry = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (expiry < today) {
          return 'Your ID document has expired. Please provide a valid, unexpired ID.';
        }
        return '';
      }

      case 'emergencyContactName': {
        const trimmed = value.trim();
        if (!trimmed) return 'Emergency contact full name is required.';
        if (trimmed.length < 3) return 'Emergency contact name must be at least 3 characters.';
        if (currentForm.fullName && trimmed.toLowerCase() === currentForm.fullName.trim().toLowerCase()) {
          return 'Emergency contact cannot be yourself. Please provide a parent, spouse, or guardian.';
        }
        return '';
      }

      case 'emergencyContactRelation': {
        const trimmed = value.trim();
        if (!trimmed) return 'Please specify relationship (e.g. Parent, Spouse, Sibling, Guardian).';
        return '';
      }

      case 'emergencyContactPhone': {
        const cleaned = value.replace(/[\s-]/g, '');
        if (!cleaned) return 'Emergency contact phone number is required.';
        if (!ghanaPhoneRegex.test(cleaned)) {
          return 'Enter a valid Ghana phone number (e.g. 024 123 4567).';
        }
        if (currentForm.phone && cleaned === currentForm.phone.replace(/[\s-]/g, '')) {
          return 'Emergency contact phone should be different from your own phone number.';
        }
        return '';
      }

      case 'momoNumber': {
        if (currentForm.paymentMethod === 'Cash / Pay at Office') return '';
        const cleaned = value.replace(/[\s-]/g, '');
        if (!cleaned) return 'Mobile Money number is required to receive payment prompt.';
        if (!ghanaPhoneRegex.test(cleaned)) {
          return 'Enter a valid 10-digit Ghana Mobile Money number (e.g. 024 123 4567).';
        }
        return '';
      }

      default:
        return '';
    }
  };

  // ── On Blur Handler (Validates when loses focus) ──────────────────────
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errorMsg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  // ── On Change Handler (Clears errors dynamically as user types) ────────
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    // If user changes idType, re-validate idNumber against the new type
    if (name === 'idType') {
      if (touched.idNumber) {
        const err = validateField('idNumber', formData.idNumber, updated);
        setErrors((prev) => ({ ...prev, idNumber: err }));
      }
    } else if (touched[name]) {
      // Re-validate if already touched
      const err = validateField(name, value, updated);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  // ── Photo Upload Handler ───────────────────────────────────────────────
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, photo: 'Please upload an image file (JPG or PNG).' }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, photo: 'Passport photograph must be less than 5 MB.' }));
      return;
    }
    setPassportPhoto(file);
    setErrors((prev) => ({ ...prev, photo: '' }));
    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setPassportPhoto(null);
    setPhotoPreview(null);
    if (photoInputRef.current) photoInputRef.current.value = '';
    setErrors((prev) => ({ ...prev, photo: 'Passport photograph is required.' }));
  };

  // ── Helper to determine input style based on custom validation ─────────
  const getInputClass = (name: string) => {
    const isError = touched[name] && !!errors[name];
    const isValid = touched[name] && !errors[name] && formData[name as keyof typeof formData];

    return `w-full px-3 py-2 border rounded text-sm transition focus:outline-none ${
      isError
        ? 'border-red-500 bg-red-50/20 text-gray-900 focus:border-red-500 focus:ring-1 focus:ring-red-200'
        : isValid
        ? 'border-gray-300 focus:border-blue-700 focus:ring-1 focus:ring-blue-100'
        : 'border-gray-300 focus:border-blue-700'
    }`;
  };

  // ── Form Submit Handler with Full Validation ───────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched: Record<string, boolean> = {
      fullName: true,
      phone: true,
      whatsappNumber: true,
      email: true,
      dateOfBirth: true,
      idNumber: true,
      idExpiry: true,
      emergencyContactName: true,
      emergencyContactRelation: true,
      emergencyContactPhone: true,
      momoNumber: true,
      photo: true,
    };
    setTouched(allTouched);

    // Validate all fields
    const newErrors: Record<string, string> = {
      fullName: validateField('fullName', formData.fullName),
      phone: validateField('phone', formData.phone),
      whatsappNumber: validateField('whatsappNumber', formData.whatsappNumber),
      email: validateField('email', formData.email),
      dateOfBirth: validateField('dateOfBirth', formData.dateOfBirth),
      idNumber: validateField('idNumber', formData.idNumber),
      idExpiry: validateField('idExpiry', formData.idExpiry),
      emergencyContactName: validateField('emergencyContactName', formData.emergencyContactName),
      emergencyContactRelation: validateField('emergencyContactRelation', formData.emergencyContactRelation),
      emergencyContactPhone: validateField('emergencyContactPhone', formData.emergencyContactPhone),
      momoNumber: validateField('momoNumber', formData.momoNumber),
    };

    if (!passportPhoto && !photoPreview) {
      newErrors.photo = 'Please upload a passport-sized photograph for your DVLA record.';
    }

    setErrors(newErrors);

    // Check if any error exists
    const hasError = Object.values(newErrors).some((err) => !!err);

    if (hasError) {
      // Find the first field with an error and scroll to it
      const firstErrorField = Object.keys(newErrors).find((k) => !!newErrors[k]);
      if (firstErrorField) {
        const element = document.getElementsByName(firstErrorField)[0] || photoInputRef.current;
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if ('focus' in element && typeof element.focus === 'function') {
            element.focus();
          }
        }
      }
      return;
    }

    try {
      const res = await submitEnrollment({
        variables: {
          input: {
            fullName: formData.fullName.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            whatsappNumber: (formData.whatsappNumber || formData.phone).trim(),
            dateOfBirth: formData.dateOfBirth,
            gender: formData.gender,
            location: formData.location,
            idType: formData.idType,
            idNumber: formData.idNumber.trim().toUpperCase(),
            idExpiry: formData.idExpiry,
            emergencyContactName: formData.emergencyContactName.trim(),
            emergencyContactRelation: formData.emergencyContactRelation.trim(),
            emergencyContactPhone: formData.emergencyContactPhone.trim(),
            passportPhotoUrl: photoPreview || '',
            courseId: formData.courseId,
            packageId: formData.packageId,
            transmission: formData.transmission,
            preferredTime: formData.preferredTime,
            paymentMethod: formData.paymentMethod,
            momoNumber: formData.momoNumber.trim(),
          },
        },
      });

      if (res.data?.submitEnrollment?.success) {
        setSubmissionResult({
          referenceCode: res.data.submitEnrollment.referenceCode,
          studentId: res.data.submitEnrollment.studentId,
          amountDue: res.data.submitEnrollment.amountDue,
          message: res.data.submitEnrollment.message,
        });
        window.scrollTo({ top: 100, behavior: 'smooth' });
      }
    } catch (err: any) {
      console.error(err);
      alert('An error occurred during submission. Please try again or call 024 374 4631.');
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Page Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            Student Admissions
          </span>
          <h1 className="text-3xl font-bold text-gray-900 mt-3 mb-2">
            Online Registration Form
          </h1>
          <p className="text-gray-600 text-sm">
            Please fill in your details accurately to register for classes. Need help? Call{' '}
            <a href="tel:0243744631" className="text-blue-700 font-bold hover:underline">
              024 374 4631
            </a>
          </p>
        </div>

        {/* Success Confirmation Card */}
        {submissionResult ? (
          <div className="bg-white border border-gray-200 rounded-lg p-8 sm:p-10 shadow-sm text-center">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              <FaCheckCircle />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Registration Received!
            </h2>
            <p className="text-gray-600 text-sm max-w-md mx-auto mb-6">
              Thank you for enrolling with Rehotech Driving School. Your student profile has been created.
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 max-w-md mx-auto text-left space-y-3 mb-8 text-sm">
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-500">Student ID:</span>
                <span className="font-bold text-blue-700 font-mono">
                  {submissionResult.studentId}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-500">Reference Code:</span>
                <span className="font-bold text-gray-900 font-mono">
                  {submissionResult.referenceCode}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-500">Course Selected:</span>
                <span className="font-medium text-gray-900">{selectedCourse.title}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-500">Tuition Fee:</span>
                <span className="font-bold text-gray-900">
                  GH₵ {selectedPackage.price.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">ID Verification:</span>
                <span className="font-medium text-gray-900">
                  {formData.idType} ({formData.idNumber || 'Pending'})
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-gray-500 mb-8 max-w-md mx-auto text-left">
              <p className="font-bold text-gray-700 uppercase tracking-wider">Next Steps:</p>
              <p>1. Our admissions officer will call you to confirm your schedule.</p>
              <p>2. A Zoom orientation link will be sent to your phone via SMS/WhatsApp.</p>
              <p>3. You can log into your Student Portal anytime using your Student ID.</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to={`/driving-school/portal?studentId=${submissionResult.studentId}`}
                className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-2.5 rounded text-sm transition"
              >
                Go to Student Portal
              </Link>
              <Link
                to="/driving-school"
                className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold px-6 py-2.5 rounded text-sm transition"
              >
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          /* Main Registration Form with Custom Validation */
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-8"
          >
            {/* 1. Personal Details */}
            <div>
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
                <h2 className="text-lg font-bold text-gray-900">
                  1. Personal Information
                </h2>
                <span className="text-xs text-gray-500">* Required fields</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Full Name (as written on your official ID) *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Kwame Mensah"
                    className={getInputClass('fullName')}
                  />
                  {touched.fullName && errors.fullName && (
                    <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Primary Phone */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Primary Phone Number (Calls & SMS) *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g. 024 123 4567"
                    className={getInputClass('phone')}
                  />
                  {touched.phone && errors.phone && (
                    <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* WhatsApp Phone */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    WhatsApp Number (Optional)
                  </label>
                  <input
                    type="tel"
                    name="whatsappNumber"
                    value={formData.whatsappNumber}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g. 024 123 4567"
                    className={getInputClass('whatsappNumber')}
                  />
                  {touched.whatsappNumber && errors.whatsappNumber && (
                    <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.whatsappNumber}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g. kwame@example.com"
                    className={getInputClass('email')}
                  />
                  {touched.email && errors.email && (
                    <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Date of Birth */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Date of Birth (Must be 18+ years) *
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={getInputClass('dateOfBirth')}
                  />
                  {touched.dateOfBirth && errors.dateOfBirth && (
                    <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.dateOfBirth}
                    </p>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                {/* Campus / Location */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Preferred Campus
                  </label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                  >
                    <option value="Accra (East Legon / UPSA)">Accra (East Legon / UPSA)</option>
                    <option value="Kumasi (Ahodwo / Danyame HQ)">Kumasi (Ahodwo / Danyame HQ)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 2. Identification Details (Ghana Card / Passport) */}
            <div>
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2 mb-4">
                <FaIdCard className="text-blue-700 text-sm" />
                <h2 className="text-lg font-bold text-gray-900">
                  2. Identification Details (Ghana Card or Passport)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* ID Type */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    ID Type *
                  </label>
                  <select
                    name="idType"
                    value={formData.idType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                  >
                    <option value="Ghana Card">Ghana Card (National ID)</option>
                    <option value="Passport">Valid Ghanaian Passport</option>
                  </select>
                </div>

                {/* ID Number */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    {formData.idType === 'Ghana Card' ? 'Ghana Card Pin *' : 'Passport Number *'}
                  </label>
                  <input
                    type="text"
                    name="idNumber"
                    value={formData.idNumber}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder={formData.idType === 'Ghana Card' ? 'GHA-712345678-9' : 'e.g. G1234567'}
                    className={`${getInputClass('idNumber')} font-mono uppercase`}
                  />
                  {touched.idNumber && errors.idNumber && (
                    <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.idNumber}
                    </p>
                  )}
                </div>

                {/* ID Expiry */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    ID Expiry Date
                  </label>
                  <input
                    type="date"
                    name="idExpiry"
                    value={formData.idExpiry}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={getInputClass('idExpiry')}
                  />
                  {touched.idExpiry && errors.idExpiry && (
                    <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.idExpiry}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 3. Emergency Contact Person */}
            <div>
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2 mb-4">
                <FaUserShield className="text-blue-700 text-sm" />
                <h2 className="text-lg font-bold text-gray-900">
                  3. Emergency Contact Person
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Emergency Contact Name */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Contact Full Name *
                  </label>
                  <input
                    type="text"
                    name="emergencyContactName"
                    value={formData.emergencyContactName}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Mary Mensah"
                    className={getInputClass('emergencyContactName')}
                  />
                  {touched.emergencyContactName && errors.emergencyContactName && (
                    <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.emergencyContactName}
                    </p>
                  )}
                </div>

                {/* Relationship */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Relationship *
                  </label>
                  <input
                    type="text"
                    name="emergencyContactRelation"
                    value={formData.emergencyContactRelation}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Parent / Spouse / Sibling"
                    className={getInputClass('emergencyContactRelation')}
                  />
                  {touched.emergencyContactRelation && errors.emergencyContactRelation && (
                    <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.emergencyContactRelation}
                    </p>
                  )}
                </div>

                {/* Emergency Contact Phone */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="emergencyContactPhone"
                    value={formData.emergencyContactPhone}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g. 024 987 6543"
                    className={getInputClass('emergencyContactPhone')}
                  />
                  {touched.emergencyContactPhone && errors.emergencyContactPhone && (
                    <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.emergencyContactPhone}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 4. Passport Photo Upload */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-2">
                4. Passport Photograph *
              </h2>
              <p className="text-xs text-gray-500 mb-3">
                Upload a clear passport-sized photo on a plain background (JPG or PNG, max 5 MB).
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                {photoPreview ? (
                  <div className="relative w-32 h-36 border-2 border-blue-700 rounded overflow-hidden shadow-sm">
                    <img
                      src={photoPreview}
                      alt="Passport Preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={removePhoto}
                      className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full text-xs hover:bg-red-700 transition"
                      title="Remove photo"
                    >
                      <FaTrash className="text-[10px]" />
                    </button>
                  </div>
                ) : (
                  <div className={`w-32 h-36 border-2 border-dashed rounded flex flex-col items-center justify-center text-xs ${
                    errors.photo ? 'border-red-500 bg-red-50/20 text-red-500' : 'border-gray-300 bg-gray-50 text-gray-400'
                  }`}>
                    <FaUpload className="text-xl mb-1" />
                    <span>No photo yet</span>
                  </div>
                )}

                <div className="space-y-2">
                  <input
                    type="file"
                    ref={photoInputRef}
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="text-xs text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                  />
                  <p className="text-[11px] text-gray-400">
                    Required for your official student file and DVLA application form.
                  </p>
                  {errors.photo && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                      <FaExclamationCircle className="shrink-0 text-red-500" />
                      {errors.photo}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 5. Course & Schedule Selection */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-4">
                5. Course & Schedule Selection
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Select Course *
                  </label>
                  <select
                    name="courseId"
                    value={formData.courseId}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                  >
                    {coursesList.map((c: Course) => (
                      <option key={c.id} value={c.id}>
                        {c.title} ({c.duration})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Select Tuition Package *
                  </label>
                  <select
                    name="packageId"
                    value={formData.packageId}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                  >
                    {packagesList.map((p: PackageTier) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — GH₵ {p.price.toLocaleString()}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Transmission Type
                  </label>
                  <select
                    name="transmission"
                    value={formData.transmission}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                  >
                    <option value="Automatic Transmission">Automatic Transmission</option>
                    <option value="Manual Transmission">Manual Transmission</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Preferred Practical Time
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                  >
                    <option value="Weekend Cohort (Saturdays & Sundays)">
                      Weekend Cohort (Saturdays & Sundays)
                    </option>
                    <option value="Weekday Morning (7:00 AM – 11:00 AM)">
                      Weekday Morning (7:00 AM – 11:00 AM)
                    </option>
                    <option value="Weekday Afternoon (2:00 PM – 5:00 PM)">
                      Weekday Afternoon (2:00 PM – 5:00 PM)
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* 6. Payment Method */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-4">
                6. Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Preferred Payment Option
                  </label>
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                  >
                    <option value="MTN Mobile Money">MTN Mobile Money</option>
                    <option value="Telecel Cash">Telecel Cash</option>
                    <option value="AT Money">AT Money</option>
                    <option value="Cash / Pay at Office">Cash / Pay at Office</option>
                  </select>
                </div>

                {formData.paymentMethod !== 'Cash / Pay at Office' && (
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Mobile Money Number *
                    </label>
                    <input
                      type="tel"
                      name="momoNumber"
                      value={formData.momoNumber}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      placeholder="e.g. 024 123 4567"
                      className={getInputClass('momoNumber')}
                    />
                    {touched.momoNumber && errors.momoNumber && (
                      <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                        <FaExclamationCircle className="shrink-0 text-red-500" />
                        {errors.momoNumber}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Price Summary & Submit */}
            <div className="bg-blue-50 border border-blue-200 rounded p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-blue-800 font-semibold uppercase tracking-wider">
                  Selected Package Tuition:
                </span>
                <div className="text-2xl font-extrabold text-blue-900">
                  GH₵ {selectedPackage.price.toLocaleString()}
                </div>
                <span className="text-xs text-blue-700">
                  {selectedCourse.title} • {formData.transmission}
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-3 rounded text-sm transition shadow-md disabled:opacity-50"
              >
                {loading ? 'Validating & Submitting...' : 'Submit Registration'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
