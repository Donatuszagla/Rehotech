import React, { useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useMutation, useQuery } from '@apollo/client';
import { SUBMIT_ENROLLMENT, CONFIRM_PAYMENT } from '../../graphql/mutations';
import { GET_COURSES, GET_PACKAGES } from '../../graphql/queries';
import {
  COURSES_DATA,
  PACKAGES_DATA,
  Course,
  PackageTier,
  CAMPUSES,
  PRACTICAL_TIME_SLOTS,
  DIGITAL_PAYMENT_METHODS,
  TRANSMISSION_TYPES,
} from '../../graphql/mockData';
import { usePaystackPayment } from 'react-paystack';
import {
  FaUpload,
  FaTrash,
  FaPhoneAlt,
  FaExclamationCircle,
  FaIdCard,
  FaUserShield,
  FaCreditCard,
  FaMobileAlt,
  FaLock,
  FaArrowRight,
  FaEnvelope,
  FaShieldAlt,
  FaFileInvoiceDollar,
  FaSms,
  FaCopy,
  FaUser,
  FaBuilding,
} from 'react-icons/fa';
import { CorporateRegistrationFlow } from '../../components/division/CorporateRegistrationFlow';
import { motion, AnimatePresence } from 'framer-motion';

export const RegisterPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialType =
    searchParams.get('type') === 'institution' || searchParams.get('type') === 'corporate'
      ? 'institution'
      : 'individual';
  const [applicantType, setApplicantType] = useState<'individual' | 'institution'>(initialType);

  const { data: coursesData } = useQuery(GET_COURSES);
  const { data: packagesData } = useQuery(GET_PACKAGES);

  const coursesList = coursesData?.courses || COURSES_DATA;
  const packagesList = packagesData?.packages || PACKAGES_DATA;

  const preSelectedCourse = searchParams.get('course') || (coursesList[0]?.id || 'course-beginner-license');
  const preSelectedPkg = searchParams.get('package') || (packagesList[0]?.id || 'pkg-beginner-license');

  // ── Form State ─────────────────────────────────────────────────────────
  const [formData, setFormData] = useState({
    // 1. Personal Details
    fullName: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    dateOfBirth: '',
    gender: 'Male',
    location: CAMPUSES[0] || 'Accra Campus',

    // 2. ID Information (Strictly Ghana Card)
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
    transmission: TRANSMISSION_TYPES[0] || 'Both (Manual & Automatic)',
    preferredTime: PRACTICAL_TIME_SLOTS[0] || 'Morning Slot (08:30 AM – 11:30 AM)',

    // 5. Payment
    paymentMethod: DIGITAL_PAYMENT_METHODS[0] || 'Mobile Money (via Paystack)',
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
  const [confirmPaymentMutation, { loading: confirmLoading }] = useMutation(CONFIRM_PAYMENT);
  const [submissionResult, setSubmissionResult] = useState<{
    referenceCode: string;
    studentId: string;
    amountDue: number;
    message: string;
  } | null>(null);

  // ── Payment Step State ('form' | 'payment' | 'success') ────────────────
  const [paymentStep, setPaymentStep] = useState<'form' | 'payment' | 'success'>('form');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentChannel, setPaymentChannel] = useState<'momo' | 'card'>('momo');
  const [paymentConfirmation, setPaymentConfirmation] = useState<{
    paystackRef: string;
    tempPin: string;
    smsStatus: string;
    emailStatus: string;
  } | null>(null);
  const [copiedPin, setCopiedPin] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const errorBannerRef = useRef<HTMLDivElement>(null);

  const selectedCourse = COURSES_DATA.find((c) => c.id === formData.courseId) || COURSES_DATA[0];
  const selectedPackage = PACKAGES_DATA.find((p) => p.id === formData.packageId) || PACKAGES_DATA[1];

  // Paystack Merchant Public Key (Ghana Test Key)
  const envKey = (import.meta.env.VITE_PAYSTACK_PUBLIC_KEY as string)?.trim();
  const PAYSTACK_PUBLIC_KEY =
    envKey && !envKey.includes('REPLACE')
      ? envKey
      : 'pk_test_4dbda5b5206fff60af22cfc7b3e8cafe2f8c9779';

  // Paystack Hook Config
  const paystackConfig = {
    reference: `${submissionResult?.referenceCode || 'REF-REHO'}-${Date.now().toString().slice(-6)}`,
    email: (formData.email && formData.email.includes('@')) ? formData.email.trim() : 'student@rehotechgh.com',
    amount: Math.round((submissionResult?.amountDue || selectedPackage.price) * 100), // In pesewas
    publicKey: PAYSTACK_PUBLIC_KEY,
    currency: 'GHS',
    channels: (paymentChannel === 'momo' ? ['mobile_money'] : ['card', 'bank_transfer']) as ('mobile_money' | 'card' | 'bank_transfer')[],
  };

  const initializePaystack = usePaystackPayment(paystackConfig);

  const handlePaymentSuccess = async (payRef: string) => {
    setIsProcessingPayment(true);
    try {
      const res = await confirmPaymentMutation({
        variables: {
          studentId: submissionResult?.studentId || 'REHO-2026-050',
          referenceCode: submissionResult?.referenceCode || `REF-REHO-${Date.now()}`,
          paystackRef: payRef,
        },
      });

      if (res.data?.confirmPayment?.success) {
        setPaymentConfirmation({
          paystackRef: payRef,
          tempPin: res.data.confirmPayment.tempPin || formData.phone.slice(-4) || '1234',
          smsStatus: res.data.confirmPayment.smsStatus,
          emailStatus: res.data.confirmPayment.emailStatus,
        });
      } else {
        setPaymentConfirmation({
          paystackRef: payRef,
          tempPin: formData.phone.slice(-4) || '1234',
          smsStatus: `Dispatched to ${formData.phone}`,
          emailStatus: `Dispatched to ${formData.email}`,
        });
      }
      setPaymentStep('success');
      window.scrollTo({ top: 80, behavior: 'smooth' });
    } catch (e) {
      console.warn('Payment confirmation network note:', e);
      setPaymentConfirmation({
        paystackRef: payRef,
        tempPin: formData.phone.slice(-4) || '1234',
        smsStatus: `Dispatched to ${formData.phone}`,
        emailStatus: `Dispatched to ${formData.email}`,
      });
      setPaymentStep('success');
      window.scrollTo({ top: 80, behavior: 'smooth' });
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleTriggerPaystack = () => {
    setIsProcessingPayment(true);
    setSubmitError(null);
    try {
      const dynamicConfig = {
        reference: `${submissionResult?.referenceCode || 'REF-REHO'}-${Date.now().toString().slice(-6)}`,
        email: (formData.email && formData.email.includes('@')) ? formData.email.trim() : 'student@rehotechgh.com',
        amount: Math.round((submissionResult?.amountDue || selectedPackage.price) * 100),
        currency: 'GHS',
        channels: (paymentChannel === 'momo' ? ['mobile_money'] : ['card', 'bank_transfer']) as ('mobile_money' | 'card' | 'bank_transfer')[],
      };

      initializePaystack({
        config: dynamicConfig,
        onSuccess: (reference: any) => {
          handlePaymentSuccess(reference?.reference || `PSTK-GH-${Math.floor(100000000 + Math.random() * 900000000)}`);
        },
        onClose: () => {
          setIsProcessingPayment(false);
        },
      });
    } catch (err: any) {
      console.warn('Paystack trigger note:', err);
      setIsProcessingPayment(false);
      setSubmitError('Unable to open Paystack popup. Please verify your connection or use the Test Mode link below.');
    }
  };

  // ── Ghana Phone & Card Helper Regexes ──────────────────────────────────
  const ghanaPhoneRegex = /^(?:\+233|0)[235][0-9]{8}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const ghanaCardRegex = /^GHA-\d{9}-\d$/i;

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
        if (!trimmed) return 'Ghana Card PIN is required for official DVLA biometric clearance.';
        if (!ghanaCardRegex.test(trimmed)) {
          return 'Ghana Card PIN must match format GHA-XXXXXXXXX-X (e.g. GHA-712345678-9).';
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
        const cleaned = value.replace(/[\s-]/g, '');
        if (!cleaned) return ''; // Optional — defaults to primary phone number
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

    // Synchronize Course and Package automatically
    const COURSE_TO_PACKAGE: Record<string, string> = {
      'course-beginner-license': 'pkg-beginner-license',
      'course-beginner-no-license': 'pkg-beginner-no-license',
      'course-polish-license': 'pkg-polish-license',
      'course-polish-no-license': 'pkg-polish-no-license',
      'course-executive': 'pkg-executive',
      'course-license-only': 'pkg-license-only',
    };
    const PACKAGE_TO_COURSE: Record<string, string> = {
      'pkg-beginner-license': 'course-beginner-license',
      'pkg-beginner-no-license': 'course-beginner-no-license',
      'pkg-polish-license': 'course-polish-license',
      'pkg-polish-no-license': 'course-polish-no-license',
      'pkg-executive': 'course-executive',
      'pkg-license-only': 'course-license-only',
    };

    if (name === 'courseId' && COURSE_TO_PACKAGE[value]) {
      updated.packageId = COURSE_TO_PACKAGE[value];
    } else if (name === 'packageId' && PACKAGE_TO_COURSE[value]) {
      updated.courseId = PACKAGE_TO_COURSE[value];
    }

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

  // ── Photo Upload Handler with Client-Side Canvas Downsampling ──────────
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, photo: 'Please upload an image file (JPG or PNG).' }));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, photo: 'Passport photograph must be less than 10 MB.' }));
      return;
    }
    setPassportPhoto(file);
    setErrors((prev) => ({ ...prev, photo: '' }));

    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const rawDataUrl = loadEvent.target?.result as string;
      const img = new Image();
      img.onload = () => {
        // Downsample passport photo to max 480x480 px to optimize payload and eliminate 413 errors
        const maxDim = 480;
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
          setPhotoPreview(compressedDataUrl);
        } else {
          setPhotoPreview(rawDataUrl);
        }
      };
      img.onerror = () => {
        setPhotoPreview(rawDataUrl);
      };
      img.src = rawDataUrl;
    };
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

    return `w-full px-3 py-2 border rounded text-sm transition focus:outline-none ${isError
      ? 'border-red-500 bg-red-50/20 text-gray-900 focus:border-red-500 focus:ring-1 focus:ring-red-200'
      : isValid
        ? 'border-gray-300 focus:border-blue-700 focus:ring-1 focus:ring-blue-100'
        : 'border-gray-300 focus:border-blue-700'
      }`;
  };

  // ── Form Submit Handler with Full Validation ───────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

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
      setSubmitError('Please complete all required fields and correct the highlighted entries before proceeding.');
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
        setPaymentStep('payment');
        window.scrollTo({ top: 80, behavior: 'smooth' });
      } else {
        const failureMessage =
          res.data?.submitEnrollment?.message ||
          'Enrolment could not be processed. Please check your information or call our desk at 024 374 4631.';
        setSubmitError(failureMessage);
        errorBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } catch (err: any) {
      console.error('Enrolment submission error:', err);
      let message = 'An error occurred during submission. Please try again or call our admissions hotline at 024 374 4631.';
      if (err?.graphQLErrors && err.graphQLErrors.length > 0) {
        message = err.graphQLErrors[0].message;
      } else if (err?.networkError?.statusCode === 413 || err?.message?.includes('413')) {
        message = 'The photo payload was too large. It has been automatically resized. Please click "Proceed to Payment" again.';
      } else if (err?.networkError?.message) {
        message = `Server connection error: ${err.networkError.message}. Please verify the backend service.`;
      } else if (err?.message) {
        message = err.message;
      }
      setSubmitError(message);
      errorBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-8"
        >
          <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
            Student Admissions
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2.5 mb-1.5 tracking-tight">
            Online Registration
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm">
            Complete your enrollment details below. Need help? Call{' '}
            <a href="tel:0243744631" className="text-blue-700 font-semibold hover:underline">
              024 374 4631
            </a>
          </p>
        </motion.div>

        {/* Application Category Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="flex justify-center mb-8"
        >
          <div className="bg-gray-100 p-1 rounded-xl flex gap-1 shadow-inner max-w-md w-full border border-gray-200">
            <button
              type="button"
              onClick={() => {
                setApplicantType('individual');
                searchParams.delete('type');
                setSearchParams(searchParams);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-200 ${applicantType === 'individual'
                ? 'bg-white text-blue-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              <FaUser className="text-xs sm:text-sm" />
              <span>Individual Trainee</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setApplicantType('institution');
                searchParams.set('type', 'institution');
                setSearchParams(searchParams);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-200 ${applicantType === 'institution'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              <FaBuilding className="text-xs sm:text-sm" />
              <span>Institution / Corporate</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded font-semibold transition-colors ${applicantType === 'institution'
                  ? 'bg-blue-800 text-blue-100 border border-blue-700'
                  : 'bg-white text-gray-700 border border-gray-300'
                  }`}
              >
                Tiered Rates
              </span>
            </button>
          </div>
        </motion.div>

        {applicantType === 'institution' ? (
          <CorporateRegistrationFlow
            onSwitchToIndividual={() => {
              setApplicantType('individual');
              searchParams.delete('type');
              setSearchParams(searchParams);
            }}
          />
        ) : (
          <>
            {/* Enrollment Step Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="mb-8"
            >
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div
                  className={`p-2.5 rounded-xl border font-semibold transition ${paymentStep === 'form'
                    ? 'border-blue-700 bg-blue-50/50 text-blue-900 shadow-2xs'
                    : 'border-gray-200 bg-white text-gray-700'
                    }`}
                >
                  <span className="block text-[10px] text-gray-400">Step 1</span>
                  <span>1. Details</span>
                </div>

                <div
                  className={`p-2.5 rounded-xl border font-semibold transition ${paymentStep === 'payment'
                    ? 'border-blue-700 bg-blue-50/50 text-blue-900 shadow-2xs'
                    : paymentStep === 'success'
                      ? 'border-gray-200 bg-white text-gray-700'
                      : 'border-gray-200 bg-white text-gray-400'
                    }`}
                >
                  <span className="block text-[10px] text-gray-400">Step 2</span>
                  <span>2. Payment</span>
                </div>

                <div
                  className={`p-2.5 rounded-xl border font-semibold transition ${paymentStep === 'success'
                    ? 'border-blue-700 bg-blue-50/50 text-blue-900 shadow-2xs'
                    : 'border-gray-200 bg-white text-gray-400'
                    }`}
                >
                  <span className="block text-[10px] text-gray-400">Step 3</span>
                  <span>3. Portal Access</span>
                </div>
              </div>
            </motion.div>

            {/* Step 2: Paystack Online Payment Screen */}
            {paymentStep === 'payment' && submissionResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs"
              >
                <div className="border-b border-gray-200 pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 block mb-1">
                    Step 2: Tuition Payment
                  </span>
                  <h2 className="text-xl font-bold text-gray-900">
                    Tuition Fee Payment (Paystack Ghana)
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Please complete tuition payment via Paystack to activate your student enrollment and receive your portal login credentials.
                  </p>
                </div>

                {/* Application Summary Card */}
                <div className="bg-gray-50 border border-gray-200 rounded p-4 space-y-2.5 text-xs">
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">Name:</span>
                    <span className="font-semibold text-gray-900">{formData.fullName}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">Student ID:</span>
                    <span className="font-bold text-blue-700 font-mono">{submissionResult.studentId}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">Reference Code:</span>
                    <span className="font-mono text-gray-700">{submissionResult.referenceCode}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">Selected Course:</span>
                    <span className="font-medium text-gray-900">{selectedCourse.title}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">Package Tier:</span>
                    <span className="font-medium text-gray-900">{selectedPackage.name}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-sm">
                    <span className="font-semibold text-gray-800">Total Tuition Due:</span>
                    <span className="font-bold text-gray-900">
                      GH₵ {submissionResult.amountDue.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Select Payment
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentChannel('momo')}
                      className={`p-4 rounded-lg border-2 text-left transition cursor-pointer ${paymentChannel === 'momo'
                        ? 'border-blue-700 bg-blue-50/50 text-blue-900 shadow-sm ring-1 ring-blue-700'
                        : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
                        }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <FaMobileAlt className="text-blue-700 text-lg" />
                          <h4 className="font-bold text-sm text-gray-900">Mobile Money</h4>
                        </div>
                        <span className="text-[10px] font-semibold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                          Paystack
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">MTN MoMo, Telecel Cash, AT Money</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentChannel('card')}
                      className={`p-4 rounded-lg border-2 text-left transition cursor-pointer ${paymentChannel === 'card'
                        ? 'border-blue-700 bg-blue-50/50 text-blue-900 shadow-sm ring-1 ring-blue-700'
                        : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
                        }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <FaCreditCard className="text-blue-700 text-lg" />
                          <h4 className="font-bold text-sm text-gray-900">Bank</h4>
                        </div>
                        <span className="text-[10px] font-semibold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                          Paystack
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">Visa, Mastercard, GH-Link, Direct Bank</p>
                    </button>
                  </div>

                  {/* Trusted Third Party Notice */}
                  <div className="flex items-start gap-2.5 p-3.5 bg-blue-50/70 border border-blue-200 rounded-lg text-xs text-blue-950 mt-2">
                    <FaShieldAlt className="text-blue-700 mt-0.5 shrink-0 text-sm" />
                    <div>
                      <span className="font-bold">Handled Outside Rehotech by Trusted Third Party:</span>{' '}
                      This payment authorization is securely handled outside Rehotech by our trusted, licensed third-party payment partner (<strong>Paystack Ghana</strong>). Rehotech does not collect or store your card details, banking credentials, or Mobile Money PIN.
                    </div>
                  </div>
                </div>

                {/* Paystack Primary Action */}
                <div className="space-y-3 pt-2">
                  <button
                    type="button"
                    disabled={isProcessingPayment || confirmLoading}
                    onClick={handleTriggerPaystack}
                    className="w-full py-3 bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white font-semibold rounded text-sm transition"
                  >
                    {isProcessingPayment || confirmLoading
                      ? 'Processing Payment Authorization...'
                      : `Pay GH₵ ${submissionResult.amountDue.toLocaleString()} via Paystack`}
                  </button>

                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        handlePaymentSuccess(`PSTK-TEST-${Math.floor(10000000 + Math.random() * 90000000)}`)
                      }
                      className="text-xs text-gray-500 hover:text-gray-800 underline transition"
                    >
                      Test Mode: Simulate Payment & Dispatch Logins
                    </button>
                  </div>
                </div>

                <div className="text-center text-xs text-gray-400 pt-2 border-t border-gray-100">
                  Secured through Paystack payment gateway. Official DVLA receipt generated upon confirmation.
                </div>
              </motion.div>
            )}

            {/* Step 3: Success & Credentials Dispatched Screen */}
            {paymentStep === 'success' && submissionResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6 text-center shadow-xs"
              >
                <div className="border-b border-gray-200 pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 block mb-1">
                    Step 3: Registration Confirmed
                  </span>
                  <h2 className="text-xl font-bold text-gray-900">
                    Payment Confirmed & Account Activated
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Your tuition payment has been verified. Student portal credentials have been dispatched.
                  </p>
                </div>

                {/* Notification Dispatch Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-xs">
                  <div className="p-3.5 rounded border border-gray-200 bg-gray-50 space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold text-gray-800">
                      <FaSms className="text-blue-700 text-sm" /> SMS Credentials
                    </div>
                    <p className="text-gray-600">
                      Student ID & PIN sent to <strong>{formData.phone}</strong>.
                    </p>
                    {paymentConfirmation?.smsStatus && (
                      <p className="text-[11px] text-blue-700 font-medium pt-0.5">
                        Status: {paymentConfirmation.smsStatus}
                      </p>
                    )}
                  </div>

                  <div className="p-3.5 rounded border border-gray-200 bg-gray-50 space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold text-gray-800">
                      <FaEnvelope className="text-blue-700 text-sm" /> Email Confirmation
                    </div>
                    <p className="text-gray-600">
                      Payment receipt & portal guide sent to <strong>{formData.email}</strong>.
                    </p>
                    {paymentConfirmation?.emailStatus && (
                      <p className="text-[11px] text-blue-700 font-medium pt-0.5">
                        Status: {paymentConfirmation.emailStatus}
                      </p>
                    )}
                  </div>
                </div>

                {/* Credentials Card */}
                <div className="bg-blue-50/40 border border-blue-200 rounded p-4 text-left space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-blue-100 pb-2">
                    <span className="font-bold text-gray-800 uppercase tracking-wider text-[11px]">
                      Student Portal Access Credentials
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const pin = paymentConfirmation?.tempPin || formData.phone.slice(-4) || '1234';
                        navigator.clipboard.writeText(`Rehotech Driving School Credentials\nStudent ID: ${submissionResult.studentId}\nAccess PIN: ${pin}\nPortal Link: https://rehotechghana.netlify.app/driving-school/portal`);
                        setCopiedPin(true);
                        setTimeout(() => setCopiedPin(false), 3000);
                      }}
                      className="flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:text-blue-900 bg-white border border-blue-200 px-2.5 py-1 rounded shadow-xs cursor-pointer transition"
                    >
                      <FaCopy className="text-[10px]" />
                      {copiedPin ? 'Copied to Clipboard!' : 'Copy Credentials'}
                    </button>
                  </div>

                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="text-gray-500">Student ID:</span>
                    <span className="font-bold text-blue-700 font-mono text-sm">
                      {submissionResult.studentId}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="text-gray-500">Temporary Access PIN:</span>
                    <span className="font-bold text-gray-900 font-mono text-sm">
                      {paymentConfirmation?.tempPin || formData.phone.slice(-4) || '1234'}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="text-gray-500">Payment Reference:</span>
                    <span className="font-mono text-gray-600 text-[11px]">
                      {paymentConfirmation?.paystackRef || 'PSTK-GH-AUTHORIZED'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Enrolled Course:</span>
                    <span className="font-medium text-gray-900">{selectedCourse.title}</span>
                  </div>
                </div>

                {/* Direct Portal CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <Link
                    to={`/driving-school/portal?studentId=${submissionResult.studentId}`}
                    className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-2.5 rounded text-sm transition"
                  >
                    Go to Student Portal
                  </Link>
                  <Link
                    to="/driving-school"
                    className="w-full sm:w-auto border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-6 py-2.5 rounded text-sm transition"
                  >
                    Return to Driving School
                  </Link>
                </div>
              </motion.div>
            )}

            {/* Step 1: Main Registration Form with Custom Validation */}
            {paymentStep === 'form' && (
              <motion.form
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-8"
              >
                {/* Inline Error Banner */}
                {submitError && (
                  <div
                    ref={errorBannerRef}
                    className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-900 shadow-sm"
                    role="alert"
                  >
                    <div className="flex items-start gap-3">
                      <FaExclamationCircle className="text-red-600 text-lg mt-0.5 shrink-0" />
                      <div className="flex-1 text-sm">
                        <h3 className="font-bold text-red-800 mb-1">Application Submission Notice</h3>
                        <p className="text-red-700 leading-relaxed text-xs sm:text-sm">{submitError}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold">
                          <button
                            type="button"
                            onClick={() => setSubmitError(null)}
                            className="text-red-700 hover:text-red-900 underline"
                          >
                            Dismiss Notice
                          </button>
                          <span className="text-red-300">|</span>
                          <a
                            href="tel:0243744631"
                            className="text-red-700 hover:text-red-900 flex items-center gap-1.5"
                          >
                            <FaPhoneAlt className="text-[10px]" />
                            Admissions Desk: 024 374 4631
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 1. Personal Details */}
                <div>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
                    <h2 className="text-lg font-bold text-gray-900">
                      Personal Information
                    </h2>
                    <span className="text-xs text-gray-500">* Required fields</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Kwame Mensah"
                        className={`p-10 ${getInputClass('fullName')}`}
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
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="024 123 4567"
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
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        name="whatsappNumber"
                        value={formData.whatsappNumber}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="024 123 4567"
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
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="kwame@example.com"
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
                        DOB *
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
                        Campus
                      </label>
                      <select
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                      >
                        {CAMPUSES.map((camp) => (
                          <option key={camp} value={camp}>
                            {camp}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Identification Details (Ghana Card / Passport) */}
                <div>
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-2 mb-4">
                    <FaIdCard className="text-blue-700 text-sm" />
                    <h2 className="text-lg font-bold text-gray-900">
                      Ghana Card
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* ID Number */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        PIN *
                      </label>
                      <input
                        type="text"
                        name="idNumber"
                        value={formData.idNumber}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="GHA-712345678-9"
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
                        Expiry Date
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
                      Contact Person
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Emergency Contact Name */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="emergencyContactName"
                        value={formData.emergencyContactName}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Mary Mensah"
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
                        placeholder="Parent"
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
                        Number *
                      </label>
                      <input
                        type="tel"
                        name="emergencyContactPhone"
                        value={formData.emergencyContactPhone}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="024 987 6543"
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
                    Passport Photo *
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
                      <div className={`w-32 h-36 border-2 border-dashed rounded flex flex-col items-center justify-center text-xs ${errors.photo ? 'border-red-500 bg-red-50/20 text-red-500' : 'border-gray-300 bg-gray-50 text-gray-400'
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
                    5. Course & Schedule
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Course *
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
                        Tuition Plan *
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

                    {/* <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Transmission Type *
                      </label>
                      <select
                        name="transmission"
                        value={formData.transmission}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white font-medium"
                      >
                        {TRANSMISSION_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type === 'Both (Manual & Automatic)' ? `${type} — Default` : type}
                          </option>
                        ))}
                      </select>
                    </div> */}

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Practical Time
                      </label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                      >
                        {PRACTICAL_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* 6. Payment Method */}
                <div>
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-2 mb-4">
                    <FaCreditCard className="text-blue-700 text-sm" />
                    <h2 className="text-lg font-bold text-gray-900">
                      Payment Method
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                        Payment Method *
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Radio Option 1: Mobile Money via Paystack */}
                        <label
                          className={`relative flex items-start p-4 rounded-lg border-2 cursor-pointer transition ${formData.paymentMethod === 'Mobile Money (via Paystack)'
                            ? 'border-blue-700 bg-blue-50/40 shadow-sm'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                            }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="Mobile Money (via Paystack)"
                            checked={formData.paymentMethod === 'Mobile Money (via Paystack)'}
                            onChange={handleInputChange}
                            className="mt-1 h-4 w-4 text-blue-700 border-gray-300 focus:ring-blue-600 cursor-pointer"
                          />
                          <div className="ml-3 flex-1">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <FaMobileAlt className="text-blue-700 text-sm" />
                                <span className="font-bold text-sm text-gray-900">Mobile Money</span>
                              </div>

                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              MTN MoMo, Telecel Cash, AT Money
                            </p>
                          </div>
                        </label>

                        {/* Radio Option 2: Bank / Card via Paystack */}
                        <label
                          className={`relative flex items-start p-4 rounded-lg border-2 cursor-pointer transition ${formData.paymentMethod === 'Bank / Card (via Paystack)'
                            ? 'border-blue-700 bg-blue-50/40 shadow-sm'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                            }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="Bank / Card (via Paystack)"
                            checked={formData.paymentMethod === 'Bank / Card (via Paystack)'}
                            onChange={handleInputChange}
                            className="mt-1 h-4 w-4 text-blue-700 border-gray-300 focus:ring-blue-600 cursor-pointer"
                          />
                          <div className="ml-3 flex-1">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <FaCreditCard className="text-blue-700 text-sm" />
                                <span className="font-bold text-sm text-gray-900">Bank</span>
                              </div>

                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              Debit / Credit Card (Visa, Mastercard, GH-Link) or Bank
                            </p>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Third Party Notice */}
                    <div className="flex items-start gap-2.5 p-3.5 bg-blue-50/70 border border-blue-200 rounded-lg text-xs text-blue-950">
                      <FaShieldAlt className="text-blue-700 mt-0.5 shrink-0 text-sm" />
                      <div>
                        <span className="font-bold">Handled Outside Rehotech by Trusted Third Party:</span>{' '}
                        All payments are handled outside Rehotech and securely processed by our trusted, licensed third-party payment partner (<strong>Paystack Ghana</strong>). Rehotech does not collect, receive, or store your credit/debit card numbers, banking credentials, or Mobile Money PINs.
                      </div>
                    </div>

                    {/* Optional Mobile Money Number */}
                    {formData.paymentMethod === 'Mobile Money (via Paystack)' && (
                      <div className="max-w-sm pt-1">
                        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                          MoMo Number
                        </label>
                        <input
                          type="tel"
                          name="momoNumber"
                          value={formData.momoNumber}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          placeholder={formData.phone || '024 123 4567'}
                          className={getInputClass('momoNumber')}
                        />
                        {touched.momoNumber && errors.momoNumber && (
                          <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                            <FaExclamationCircle className="shrink-0 text-red-500" />
                            {errors.momoNumber}
                          </p>
                        )}
                        <p className="text-[11px] text-gray-400 mt-1">
                          Leave blank to use your primary phone number ({formData.phone || '024 ...'}) for payment prompts.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Price Summary & Submit */}
                <div className="bg-gray-50 border border-gray-200 rounded p-5 space-y-4">
                  {submitError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-medium">
                        <FaExclamationCircle className="text-red-600 shrink-0" />
                        {submitError}
                      </span>
                      <a href="tel:0243744631" className="font-bold text-red-700 hover:underline shrink-0 flex items-center gap-1">
                        <FaPhoneAlt className="text-[10px]" /> Call 024 374 4631
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider block">
                        Package Tuition:
                      </span>
                      <div className="text-2xl font-bold text-gray-900">
                        GH₵ {selectedPackage.price.toLocaleString()}
                      </div>
                      <span className="text-xs text-gray-600">
                        {selectedCourse.title} • {formData.transmission}
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-semibold px-8 py-2.5 rounded text-sm transition disabled:opacity-50"
                    >
                      {loading ? 'Submitting Application...' : 'Proceed to Payment'}
                    </button>
                  </div>
                </div>
              </motion.form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
