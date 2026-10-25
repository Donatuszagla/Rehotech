import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation, useQuery } from '@apollo/client';
import { SUBMIT_INSTITUTION_ENROLLMENT, CONFIRM_INSTITUTION_PAYMENT } from '../../graphql/mutations';
import { GET_PACKAGES, GET_COURSES } from '../../graphql/queries';
import {
  PACKAGES_DATA,
  COURSES_DATA,
  PackageTier,
  Course,
  CAMPUSES,
  TRANSMISSION_TYPES,
} from '../../graphql/mockData';
import { usePaystackPayment } from 'react-paystack';
import {
  FaBuilding,
  FaUsers,
  FaUserPlus,
  FaTrash,
  FaPercent,
  FaCheckCircle,
  FaFileInvoiceDollar,
  FaPrint,
  FaPhoneAlt,
  FaCreditCard,
  FaMobileAlt,
  FaLock,
  FaExclamationCircle,
  FaArrowRight,
  FaCopy,
} from 'react-icons/fa';

export interface TraineeRow {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  packageId: string;
  transmission: string;
}

export const CorporateRegistrationFlow: React.FC<{
  onSwitchToIndividual?: () => void;
}> = ({ onSwitchToIndividual }) => {
  const { data: packagesData } = useQuery(GET_PACKAGES);
  const { data: coursesData } = useQuery(GET_COURSES);

  const packagesList: PackageTier[] = packagesData?.packages || PACKAGES_DATA;
  const coursesList: Course[] = coursesData?.courses || COURSES_DATA;

  // ── Company / Organization Info ──────────────────────────────────────
  const [orgData, setOrgData] = useState({
    companyName: '',
    tinNumber: '',
    contactPerson: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    campus: CAMPUSES[0] || 'Accra Campus',
    trainingLocationPreference: 'Rehotech Training Grounds',
    paymentMethod: 'Paystack',
    notes: '',
  });

  // ── Trainee Roster ───────────────────────────────────────────────────
  const [trainees, setTrainees] = useState<TraineeRow[]>([
    {
      id: 'trainee-1',
      fullName: '',
      phone: '',
      email: '',
      packageId: packagesList[0]?.id || 'pkg-beginner-license',
      transmission: TRANSMISSION_TYPES[0] || 'Both (Manual & Automatic)',
    },
    {
      id: 'trainee-2',
      fullName: '',
      phone: '',
      email: '',
      packageId: packagesList[1]?.id || packagesList[0]?.id || 'pkg-defensive',
      transmission: TRANSMISSION_TYPES[0] || 'Both (Manual & Automatic)',
    },
  ]);

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedInvoice, setCopiedInvoice] = useState(false);

  // ── Submission State ─────────────────────────────────────────────────
  const [submitInstitutionEnrollment, { loading: submitting }] = useMutation(
    SUBMIT_INSTITUTION_ENROLLMENT
  );
  const [confirmInstitutionPayment, { loading: confirmingPayment }] = useMutation(
    CONFIRM_INSTITUTION_PAYMENT
  );

  const [submissionResult, setSubmissionResult] = useState<{
    applicationNumber: string;
    referenceCode: string;
    traineeCount: number;
    subtotal: number;
    discountPercentage: number;
    discountAmount: number;
    totalAmountDue: number;
    createdStudentIds: string[];
    message: string;
  } | null>(null);

  const [currentStep, setCurrentStep] = useState<'form' | 'payment' | 'invoice_view' | 'success'>('form');
  const [paymentChannel, setPaymentChannel] = useState<'momo' | 'card'>('momo');

  // ── Live Pricing & Volume Discount Calculation ───────────────────────
  const getPackagePrice = (packageId: string) => {
    const pkg = packagesList.find((p) => p.id === packageId);
    return pkg ? pkg.price : 2600;
  };

  const getPackageName = (packageId: string) => {
    const pkg = packagesList.find((p) => p.id === packageId);
    return pkg ? pkg.name : 'Driving Package';
  };

  const traineeCount = trainees.length;
  const subtotal = trainees.reduce((acc, t) => acc + getPackagePrice(t.packageId), 0);

  // Tiered Volume Discount:
  // 1 trainee: 0%, 2: 5%, 3-4: 7.5%, 5-9: 10%, 10-19: 15%, 20+: 20%
  const calculateTierDiscount = (count: number): { percent: number; nextTierAt: number | null; nextTierPercent: number | null } => {
    if (count >= 20) return { percent: 20, nextTierAt: null, nextTierPercent: null };
    if (count >= 10) return { percent: 15, nextTierAt: 20, nextTierPercent: 20 };
    if (count >= 5) return { percent: 10, nextTierAt: 10, nextTierPercent: 15 };
    if (count >= 3) return { percent: 7.5, nextTierAt: 5, nextTierPercent: 10 };
    if (count >= 2) return { percent: 5, nextTierAt: 3, nextTierPercent: 7.5 };
    return { percent: 0, nextTierAt: 2, nextTierPercent: 5 };
  };

  const discountInfo = calculateTierDiscount(traineeCount);
  const discountAmount = Math.round((subtotal * discountInfo.percent) / 100);
  const totalAmountDue = Math.max(0, subtotal - discountAmount);

  // ── Trainee Roster Management ────────────────────────────────────────
  const handleAddTrainee = () => {
    const newId = `trainee-${Date.now()}`;
    setTrainees((prev) => [
      ...prev,
      {
        id: newId,
        fullName: '',
        phone: '',
        email: '',
        packageId: packagesList[0]?.id || 'pkg-beginner-license',
        transmission: TRANSMISSION_TYPES[0] || 'Both (Manual & Automatic)',
      },
    ]);
  };

  const handleRemoveTrainee = (id: string) => {
    if (trainees.length <= 1) {
      alert('An institutional application requires at least one trainee.');
      return;
    }
    setTrainees((prev) => prev.filter((t) => t.id !== id));
  };

  const handleTraineeChange = (id: string, field: keyof TraineeRow, value: string) => {
    setTrainees((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: value } : t))
    );
  };

  // ── Validation ───────────────────────────────────────────────────────
  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (!orgData.companyName.trim()) {
      errors.companyName = 'Company or Institution name is required.';
    }
    if (!orgData.contactPerson.trim()) {
      errors.contactPerson = 'Coordinator / HR contact person is required.';
    }
    if (!orgData.email.trim() || !orgData.email.includes('@')) {
      errors.email = 'A valid corporate or contact email is required.';
    }
    if (!orgData.phone.trim() || orgData.phone.replace(/\D/g, '').length < 9) {
      errors.phone = 'Valid phone number required for SMS booking and invoice delivery.';
    }

    trainees.forEach((t, idx) => {
      if (!t.fullName.trim() || t.fullName.trim().split(/\s+/).length < 2) {
        errors[`trainee_${t.id}_name`] = `Trainee #${idx + 1}: Please enter full name (first & surname).`;
      }
    });

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ── Form Submit ──────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      window.scrollTo({ top: 150, behavior: 'smooth' });
      return;
    }

    try {
      const payloadTrainees = trainees.map((t) => {
        const pkg = packagesList.find((p) => p.id === t.packageId);
        const courseId = t.packageId.replace('pkg-', 'course-');
        const course = coursesList.find((c) => c.id === courseId);
        return {
          fullName: t.fullName.trim(),
          phone: t.phone.trim() || orgData.phone.trim(),
          email: t.email.trim() || orgData.email.trim(),
          packageId: t.packageId,
          packageName: pkg?.name || 'Standard Driving Package',
          courseId: course?.id || 'course-beginner-license',
          courseName: course?.title || 'Standard Driving Course',
          transmission: t.transmission,
        };
      });

      const res = await submitInstitutionEnrollment({
        variables: {
          input: {
            companyName: orgData.companyName.trim(),
            tinNumber: orgData.tinNumber.trim() || undefined,
            contactPerson: orgData.contactPerson.trim(),
            email: orgData.email.trim(),
            phone: orgData.phone.trim(),
            whatsappNumber: orgData.whatsappNumber.trim() || undefined,
            campus: orgData.campus,
            trainingLocationPreference: orgData.trainingLocationPreference,
            paymentMethod: orgData.paymentMethod,
            notes: orgData.notes.trim() || undefined,
            trainees: payloadTrainees,
          },
        },
      });

      if (res.data?.submitInstitutionEnrollment?.success) {
        const result = res.data.submitInstitutionEnrollment;
        setSubmissionResult({
          applicationNumber: result.applicationNumber,
          referenceCode: result.referenceCode,
          traineeCount: result.traineeCount,
          subtotal: result.subtotal,
          discountPercentage: result.discountPercentage,
          discountAmount: result.discountAmount,
          totalAmountDue: result.totalAmountDue,
          createdStudentIds: result.createdStudentIds || [],
          message: result.message,
        });

        if (orgData.paymentMethod === 'Paystack') {
          setCurrentStep('payment');
        } else {
          setCurrentStep('invoice_view');
        }
        window.scrollTo({ top: 80, behavior: 'smooth' });
      }
    } catch (err: any) {
      console.error('Corporate enrollment submit error:', err);
      setSubmitError(err.message || 'Failed to submit application. Please check details and try again.');
    }
  };

  // ── Paystack Integration ─────────────────────────────────────────────
  const envKey = (import.meta.env.VITE_PAYSTACK_PUBLIC_KEY as string)?.trim();
  const PAYSTACK_PUBLIC_KEY =
    envKey && !envKey.includes('REPLACE')
      ? envKey
      : 'pk_test_4dbda5b5206fff60af22cfc7b3e8cafe2f8c9779';

  const paystackConfig = {
    reference: `${submissionResult?.referenceCode || 'CORP-REHO'}-${Date.now().toString().slice(-6)}`,
    email: orgData.email || 'corporate@rehotechgh.com',
    amount: Math.round((submissionResult?.totalAmountDue || totalAmountDue) * 100), // In pesewas
    publicKey: PAYSTACK_PUBLIC_KEY,
    currency: 'GHS',
    channels: (paymentChannel === 'momo' ? ['mobile_money'] : ['card', 'bank_transfer']) as (
      | 'mobile_money'
      | 'card'
      | 'bank_transfer'
    )[],
  };

  const initializePaystack = usePaystackPayment(paystackConfig);

  const handlePaystackSuccess = async (payRef: string) => {
    try {
      if (submissionResult) {
        await confirmInstitutionPayment({
          variables: {
            applicationNumber: submissionResult.applicationNumber,
            referenceCode: submissionResult.referenceCode,
            paystackRef: payRef,
          },
        });
      }
      setCurrentStep('success');
      window.scrollTo({ top: 80, behavior: 'smooth' });
    } catch (e) {
      console.warn('Paystack confirmation note:', e);
      setCurrentStep('success');
      window.scrollTo({ top: 80, behavior: 'smooth' });
    }
  };

  const triggerPaystack = () => {
    try {
      initializePaystack({
        config: paystackConfig,
        onSuccess: (ref: any) => {
          handlePaystackSuccess(
            ref?.reference || `PSTK-CORP-${Math.floor(100000000 + Math.random() * 900000000)}`
          );
        },
        onClose: () => {
          console.log('Corporate Paystack modal closed.');
        },
      });
    } catch (err: any) {
      setSubmitError('Unable to open Paystack checkout. Please verify connection or select Proforma Invoice.');
    }
  };

  // ── Step Views ───────────────────────────────────────────────────────

  // 1. Success Screen (Online Payment Completed)
  if (currentStep === 'success' && submissionResult) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 text-center max-w-2xl mx-auto space-y-6 shadow-xs"
      >
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
          <FaCheckCircle />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded">
            Corporate Enrollment Confirmed
          </span>
          <h2 className="text-2xl font-bold text-gray-900 mt-3">
            Payment Confirmed for {orgData.companyName}
          </h2>
          <p className="text-sm text-gray-600 mt-2 max-w-lg mx-auto">
            Tuition for all {submissionResult.traineeCount} trainees has been confirmed. Student records and classroom access have been generated.
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 text-left text-xs space-y-2">
          <div className="flex justify-between pb-2 border-b border-gray-200">
            <span className="text-gray-500">Corporate Account Ref:</span>
            <span className="font-mono font-bold text-gray-900">{submissionResult.applicationNumber}</span>
          </div>
          <div className="flex justify-between pb-2 border-b border-gray-200">
            <span className="text-gray-500">Total Trainees Registered:</span>
            <span className="font-bold text-gray-900">{submissionResult.traineeCount} Personnel</span>
          </div>
          <div className="flex justify-between pb-2 border-b border-gray-200">
            <span className="text-gray-500">Total Paid:</span>
            <span className="font-bold text-emerald-700">GH₵ {submissionResult.totalAmountDue.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Admissions Coordinator:</span>
            <span className="text-gray-900 font-medium">{orgData.contactPerson} ({orgData.phone})</span>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold"
          >
            <FaPrint /> Print Official Receipt
          </button>
          <a
            href="/driving-school"
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold"
          >
            Return to Academy Home
          </a>
        </div>
      </motion.div>
    );
  }

  // 2. Proforma Invoice & Bank Transfer Screen
  if (currentStep === 'invoice_view' && submissionResult) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 max-w-3xl mx-auto space-y-8 shadow-xs"
      >
        {/* Printable Letterhead Header */}
        <div className="border-b border-gray-200 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-blue-950 uppercase">
                Rehotech Ghana Ltd
              </span>
              <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                Official Proforma
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              DVLA Accredited Driver Training & Automotive Services
            </p>
            <p className="text-xs text-gray-500">
              Accra Headquarters • Tel: 024 374 4631 • Email: info@rehotechgh.com
            </p>
          </div>

          <div className="text-right sm:text-right">
            <span className="text-xs text-gray-400 block">Proforma Invoice #</span>
            <span className="font-mono font-bold text-gray-900 text-sm">{submissionResult.applicationNumber}</span>
            <span className="text-xs text-gray-500 block mt-1">
              Date: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>
        </div>

        {/* Client & Billing Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div>
            <span className="font-bold text-gray-800 uppercase block mb-1">Billed To (Organization):</span>
            <div className="font-semibold text-gray-900 text-sm">{orgData.companyName}</div>
            {orgData.tinNumber && <div className="text-gray-600">TIN: {orgData.tinNumber}</div>}
            <div className="text-gray-600">Attn: {orgData.contactPerson}</div>
            <div className="text-gray-600">Email: {orgData.email}</div>
            <div className="text-gray-600">Tel: {orgData.phone}</div>
          </div>

          <div>
            <span className="font-bold text-gray-800 uppercase block mb-1">Training Program Details:</span>
            <div className="text-gray-700">Campus: <strong className="text-gray-900">{orgData.campus}</strong></div>
            <div className="text-gray-700">Location: <strong className="text-gray-900">{orgData.trainingLocationPreference}</strong></div>
            <div className="text-gray-700">Total Enrolled Trainees: <strong className="text-gray-900">{submissionResult.traineeCount} Personnel</strong></div>
            <div className="text-gray-700">Payment Status: <span className="font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">Awaiting Bank Transfer</span></div>
          </div>
        </div>

        {/* Itemized Trainee & Package Table */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">
            Itemized Trainee Schedule & Tuition Rates
          </h3>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-100 text-gray-700 uppercase font-semibold text-[11px] border-b border-gray-200">
                <tr>
                  <th className="py-2.5 px-3">#</th>
                  <th className="py-2.5 px-3">Trainee Name</th>
                  <th className="py-2.5 px-3">Selected Package</th>
                  <th className="py-2.5 px-3">Transmission</th>
                  <th className="py-2.5 px-3 text-right">Standard Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-800">
                {trainees.map((t, idx) => {
                  const price = getPackagePrice(t.packageId);
                  return (
                    <tr key={t.id} className="hover:bg-gray-50/70">
                      <td className="py-2.5 px-3 text-gray-400 font-mono">{idx + 1}</td>
                      <td className="py-2.5 px-3 font-medium text-gray-900">{t.fullName || 'Trainee ' + (idx + 1)}</td>
                      <td className="py-2.5 px-3">{getPackageName(t.packageId)}</td>
                      <td className="py-2.5 px-3 text-gray-500">{t.transmission}</td>
                      <td className="py-2.5 px-3 text-right font-mono font-medium">GH₵ {price.toLocaleString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pricing Calculation Summary */}
        <div className="flex justify-end">
          <div className="w-full sm:w-80 bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-2 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Gross Tuition Subtotal:</span>
              <span className="font-mono font-medium">GH₵ {submissionResult.subtotal.toLocaleString()}</span>
            </div>

            {submissionResult.discountPercentage > 0 && (
              <div className="flex justify-between text-emerald-700 font-medium pb-2 border-b border-gray-200">
                <span>Corporate Volume Discount ({submissionResult.discountPercentage}%):</span>
                <span className="font-mono">- GH₵ {submissionResult.discountAmount.toLocaleString()}</span>
              </div>
            )}

            <div className="flex justify-between items-center text-sm font-bold text-gray-900 pt-1">
              <span>Total Payable Due:</span>
              <span className="text-base font-extrabold text-blue-900 font-mono">
                GH₵ {submissionResult.totalAmountDue.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Official Banking & Payment Transfer Instructions */}
        <div className="border border-blue-200 bg-blue-50/50 rounded-lg p-5 space-y-3 text-xs">
          <div className="flex items-center gap-2 text-blue-950 font-bold text-sm">
            <FaBuilding className="text-blue-700" />
            Official Settlement Bank Accounts
          </div>
          <p className="text-gray-600">
            Please quote Reference Code <strong className="text-blue-900 font-mono">{submissionResult.applicationNumber}</strong> when making electronic funds transfer (EFT), cheque deposit, or Ghana Interbank Payment (GHIPSS).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="bg-white p-3 rounded border border-blue-100 shadow-2xs">
              <span className="font-bold text-gray-900 block">GCB Bank PLC</span>
              <span className="text-gray-500 block">Account Name: Rehotech Ghana Limited</span>
              <span className="text-gray-800 font-mono font-bold block mt-0.5">Account No: 1061130004921</span>
              <span className="text-gray-400 text-[10px]">Branch: High Street Commercial Branch, Accra</span>
            </div>

            <div className="bg-white p-3 rounded border border-blue-100 shadow-2xs">
              <span className="font-bold text-gray-900 block">MTN MoMo Pay Merchant</span>
              <span className="text-gray-500 block">Merchant Name: Rehotech Academy</span>
              <span className="text-gray-800 font-mono font-bold block mt-0.5">Merchant ID: 482910</span>
              <span className="text-gray-400 text-[10px]">Dial *170# &gt; MoMoPay &gt; Merchant ID: 482910</span>
            </div>
          </div>
        </div>

        {/* Print & Contact Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center pt-2">
          <div className="text-xs text-gray-500">
            Support Hotline:{' '}
            <a href="tel:0243744631" className="text-blue-700 font-bold">
              024 374 4631
            </a>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(submissionResult.applicationNumber);
                setCopiedInvoice(true);
                setTimeout(() => setCopiedInvoice(false), 2500);
              }}
              className="flex items-center gap-1.5 px-4 py-2 border border-gray-300 rounded text-gray-700 text-xs font-semibold hover:bg-gray-50"
            >
              <FaCopy /> {copiedInvoice ? 'Copied Ref!' : 'Copy Reference'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-2 px-5 py-2 rounded bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold shadow-sm"
            >
              <FaPrint /> Print / Save Proforma PDF
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // 3. Online Payment Step (Paystack Modal Prompt)
  if (currentStep === 'payment' && submissionResult) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 max-w-2xl mx-auto space-y-6 shadow-xs"
      >
        <div className="border-b border-gray-200 pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block mb-1">
            Corporate Checkout
          </span>
          <h2 className="text-xl font-bold text-gray-900">
            Settle Institutional Tuition for {orgData.companyName}
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Complete settlement via Paystack Ghana to immediately activate course registrations for all {submissionResult.traineeCount} staff members.
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-500">Application Number:</span>
            <span className="font-mono font-bold text-gray-900">{submissionResult.applicationNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Trainees Enrolled:</span>
            <span className="font-bold text-gray-900">{submissionResult.traineeCount} Trainees</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Standard Subtotal:</span>
            <span className="font-mono">GH₵ {submissionResult.subtotal.toLocaleString()}</span>
          </div>
          {submissionResult.discountPercentage > 0 && (
            <div className="flex justify-between text-emerald-700 font-medium">
              <span>Corporate Discount ({submissionResult.discountPercentage}%):</span>
              <span className="font-mono">- GH₵ {submissionResult.discountAmount.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between items-center text-sm font-bold text-gray-900 pt-2 border-t border-gray-200">
            <span>Amount Due:</span>
            <span className="text-blue-900 text-base font-extrabold font-mono">
              GH₵ {submissionResult.totalAmountDue.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Payment Channel Selector */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-gray-700">
            Select Preferred Payment Channel:
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPaymentChannel('momo')}
              className={`p-3 rounded-lg border text-left flex items-center gap-3 transition ${
                paymentChannel === 'momo'
                  ? 'border-blue-700 bg-blue-50/50 text-blue-900 ring-1 ring-blue-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <FaMobileAlt className="text-xl text-blue-700 shrink-0" />
              <div>
                <span className="font-bold text-xs block">Mobile Money</span>
                <span className="text-[11px] text-gray-500">MTN MoMo, Telecel Cash, AT Money</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPaymentChannel('card')}
              className={`p-3 rounded-lg border text-left flex items-center gap-3 transition ${
                paymentChannel === 'card'
                  ? 'border-blue-700 bg-blue-50/50 text-blue-900 ring-1 ring-blue-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <FaCreditCard className="text-xl text-blue-600 shrink-0" />
              <div>
                <span className="font-bold text-xs block">Bank Card / Transfer</span>
                <span className="text-[11px] text-gray-500">Visa, Mastercard, Bank Wire</span>
              </div>
            </button>
          </div>
        </div>

        {submitError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-xs">
            {submitError}
          </div>
        )}

        <div className="pt-2 flex flex-col gap-3">
          <button
            type="button"
            onClick={triggerPaystack}
            disabled={confirmingPayment}
            className="w-full py-3.5 bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm rounded-lg shadow-md transition flex items-center justify-center gap-2"
          >
            <FaLock />
            <span>Pay GH₵ {submissionResult.totalAmountDue.toLocaleString()} via Paystack</span>
          </button>

          <button
            type="button"
            onClick={() => setCurrentStep('invoice_view')}
            className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <FaFileInvoiceDollar /> Switch to Proforma Invoice / Bank Transfer
          </button>
        </div>
      </motion.div>
    );
  }

  // 4. Main Corporate Application Form
  return (
    <motion.form
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Top Notice */}
      <div className="bg-white border border-gray-200 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-2xs">
        <div>
          <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">
            Corporate & Fleet Admissions
          </span>
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mt-1">
            Institutional Driving & Staff Certification
          </h2>
          <p className="text-gray-500 text-xs mt-0.5 max-w-xl">
            Bulk driver enrollment with automated tiered volume discounts.
          </p>
        </div>

        {onSwitchToIndividual && (
          <button
            type="button"
            onClick={onSwitchToIndividual}
            className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium rounded border border-gray-300 transition whitespace-nowrap"
          >
            ← Individual Application
          </button>
        )}
      </div>

      {submitError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-xs flex items-center gap-2">
          <FaExclamationCircle className="text-red-500 shrink-0 text-base" />
          <span>{submitError}</span>
        </div>
      )}

      {/* ── Section 1: Organization & Coordinator Profile ──────────────── */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-7 space-y-5 shadow-2xs">
        <div className="border-b border-gray-200 pb-3 flex items-center gap-2">
          <FaBuilding className="text-blue-700 text-base" />
          <div>
            <h3 className="text-sm font-bold text-gray-900">1. Institution & Liaison Profile</h3>
            <p className="text-[11px] text-gray-500">Provide company credentials and administrative contact details.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Company / Institution Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Ghana Cocoa Board, Newmont Ltd"
              value={orgData.companyName}
              onChange={(e) => setOrgData({ ...orgData, companyName: e.target.value })}
              className={`w-full p-2.5 rounded border text-xs ${
                formErrors.companyName ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
              }`}
            />
            {formErrors.companyName && (
              <span className="text-[11px] text-red-600 mt-1 block">{formErrors.companyName}</span>
            )}
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Tax Identification No. (TIN / Reg No)
            </label>
            <input
              type="text"
              placeholder="e.g. C0001234567 (Optional for invoice)"
              value={orgData.tinNumber}
              onChange={(e) => setOrgData({ ...orgData, tinNumber: e.target.value })}
              className="w-full p-2.5 rounded border border-gray-300 text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Coordinator / HR Contact Person *
            </label>
            <input
              type="text"
              placeholder="e.g. Patricia Lamptey (HR Manager)"
              value={orgData.contactPerson}
              onChange={(e) => setOrgData({ ...orgData, contactPerson: e.target.value })}
              className={`w-full p-2.5 rounded border text-xs ${
                formErrors.contactPerson ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
              }`}
            />
            {formErrors.contactPerson && (
              <span className="text-[11px] text-red-600 mt-1 block">{formErrors.contactPerson}</span>
            )}
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Official Email Address *
            </label>
            <input
              type="email"
              placeholder="e.g. hr@companygh.com"
              value={orgData.email}
              onChange={(e) => setOrgData({ ...orgData, email: e.target.value })}
              className={`w-full p-2.5 rounded border text-xs ${
                formErrors.email ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
              }`}
            />
            {formErrors.email && (
              <span className="text-[11px] text-red-600 mt-1 block">{formErrors.email}</span>
            )}
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Official Phone Number *
            </label>
            <input
              type="tel"
              placeholder="e.g. 024 123 4567"
              value={orgData.phone}
              onChange={(e) => setOrgData({ ...orgData, phone: e.target.value })}
              className={`w-full p-2.5 rounded border text-xs ${
                formErrors.phone ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
              }`}
            />
            {formErrors.phone && (
              <span className="text-[11px] text-red-600 mt-1 block">{formErrors.phone}</span>
            )}
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              WhatsApp Contact Number
            </label>
            <input
              type="tel"
              placeholder="e.g. 024 123 4567 (Optional)"
              value={orgData.whatsappNumber}
              onChange={(e) => setOrgData({ ...orgData, whatsappNumber: e.target.value })}
              className="w-full p-2.5 rounded border border-gray-300 text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Preferred Academy Campus *
            </label>
            <select
              value={orgData.campus}
              onChange={(e) => setOrgData({ ...orgData, campus: e.target.value })}
              className="w-full p-2.5 rounded border border-gray-300 text-xs bg-white"
            >
              {CAMPUSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Training Grounds Preference
            </label>
            <select
              value={orgData.trainingLocationPreference}
              onChange={(e) => setOrgData({ ...orgData, trainingLocationPreference: e.target.value })}
              className="w-full p-2.5 rounded border border-gray-300 text-xs bg-white"
            >
              <option value="Rehotech Training Grounds">At Rehotech Accredited Grounds</option>
              <option value="Client On-Site Fleet Premises">Client On-Site / Fleet Facility</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── Section 2: Trainee Roster & Package Selection ──────────────── */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-7 space-y-6 shadow-2xs">
        <div className="border-b border-gray-200 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div className="flex items-center gap-2">
            <FaUsers className="text-blue-700 text-base" />
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                2. Trainee Roster & Package Assignments ({trainees.length})
              </h3>
              <p className="text-[11px] text-gray-500">
                Assign customized packages for each personnel. Discounts apply automatically to the total.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddTrainee}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100 rounded text-xs font-semibold transition"
          >
            <FaUserPlus /> Add Another Trainee
          </button>
        </div>

        {/* Dynamic Trainee Rows */}
        <div className="space-y-4">
          {trainees.map((trainee, index) => {
            const currentPkgPrice = getPackagePrice(trainee.packageId);
            const nameError = formErrors[`trainee_${trainee.id}_name`];

            return (
              <div
                key={trainee.id}
                className="p-4 bg-gray-50/70 border border-gray-200 rounded-lg relative hover:border-gray-300 transition"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-[10px]">
                      {index + 1}
                    </span>
                    Trainee #{index + 1}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-gray-700 bg-white px-2 py-0.5 rounded border border-gray-200">
                      GH₵ {currentPkgPrice.toLocaleString()}
                    </span>
                    {trainees.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveTrainee(trainee.id)}
                        className="text-gray-400 hover:text-red-600 text-xs p-1 rounded"
                        title="Remove Trainee"
                      >
                        <FaTrash />
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Kwame Mensah"
                      value={trainee.fullName}
                      onChange={(e) => handleTraineeChange(trainee.id, 'fullName', e.target.value)}
                      className={`w-full p-2 rounded border bg-white ${
                        nameError ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {nameError && (
                      <span className="text-[10px] text-red-600 mt-0.5 block">{nameError}</span>
                    )}
                  </div>

                  <div>
                    <label className="block font-medium text-gray-700 mb-1">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 024 000 0000"
                      value={trainee.phone}
                      onChange={(e) => handleTraineeChange(trainee.id, 'phone', e.target.value)}
                      className="w-full p-2 rounded border border-gray-300 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-gray-700 mb-1">
                      Desired Package *
                    </label>
                    <select
                      value={trainee.packageId}
                      onChange={(e) => handleTraineeChange(trainee.id, 'packageId', e.target.value)}
                      className="w-full p-2 rounded border border-gray-300 bg-white font-medium text-gray-900"
                    >
                      {packagesList.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} — GH₵ {p.price.toLocaleString()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2 md:col-span-1">
                    <label className="block font-medium text-gray-700 mb-1">
                      Transmission
                    </label>
                    <select
                      value={trainee.transmission}
                      onChange={(e) => handleTraineeChange(trainee.id, 'transmission', e.target.value)}
                      className="w-full p-2 rounded border border-gray-300 bg-white text-xs"
                    >
                      {TRANSMISSION_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={handleAddTrainee}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-xs font-semibold border border-gray-300 transition"
          >
            <FaUserPlus /> + Add Another Trainee ({trainees.length + 1})
          </button>
        </div>
      </div>

      {/* ── Section 3: Live Pricing & Tier Volume Discount Card ─────────── */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-gray-200 pb-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
              Tuition Summary
            </span>
            <h3 className="text-base font-bold text-gray-900 mt-1">
              Dynamic Pricing Breakdown & Volume Savings
            </h3>
          </div>

          <div className="text-right">
            <span className="text-xs text-gray-500">Active Roster Size:</span>
            <span className="text-sm font-bold text-gray-900 block">
              {traineeCount} {traineeCount === 1 ? 'Trainee' : 'Trainees'}
            </span>
          </div>
        </div>

        {/* Volume Discount Progress Tracker */}
        <div className="bg-gray-50 border border-gray-200 rounded p-3.5 space-y-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5 font-semibold text-gray-800">
              <FaPercent className="text-xs text-blue-700" />
              Volume Discount Applied: {discountInfo.percent}%
            </span>
            {discountInfo.nextTierAt && (
              <span className="text-gray-500 text-[11px]">
                Add {discountInfo.nextTierAt - traineeCount} more for {discountInfo.nextTierPercent}% tier
              </span>
            )}
          </div>

          {/* Tier bar */}
          <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-blue-700 h-full rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, (traineeCount / 20) * 100)}%` }}
            />
          </div>

          <div className="flex justify-between text-[10px] text-gray-400">
            <span>1-2 (0-5%)</span>
            <span>3-4 (7.5%)</span>
            <span>5-9 (10%)</span>
            <span>10-19 (15%)</span>
            <span>20+ (20%)</span>
          </div>
        </div>

        {/* Calculation Table */}
        <div className="space-y-2 text-xs pt-1">
          <div className="flex justify-between text-gray-600">
            <span>Cumulative Tuition Subtotal:</span>
            <span className="font-mono text-gray-900 font-medium">GH₵ {subtotal.toLocaleString()}</span>
          </div>

          {discountAmount > 0 ? (
            <div className="flex justify-between text-emerald-700 font-medium pb-2 border-b border-gray-200">
              <span>Institutional Volume Discount ({discountInfo.percent}%):</span>
              <span className="font-mono">- GH₵ {discountAmount.toLocaleString()}</span>
            </div>
          ) : (
            <div className="flex justify-between text-gray-500 pb-2 border-b border-gray-200">
              <span>Volume Discount:</span>
              <span>Enroll 2+ trainees for 5%–20% corporate discount</span>
            </div>
          )}

          <div className="flex justify-between items-center text-sm font-bold pt-2">
            <span className="text-gray-900">Net Total Amount Due:</span>
            <span className="text-xl font-extrabold text-blue-900 font-mono">
              GH₵ {totalAmountDue.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* ── Section 4: Settlement / Billing Option ───────────────────────── */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-7 space-y-4 shadow-2xs">
        <div className="border-b border-gray-200 pb-3">
          <h3 className="text-sm font-bold text-gray-900">3. Select Billing / Settlement Preference</h3>
          <p className="text-[11px] text-gray-500">Choose between immediate online payment or generating an official proforma invoice.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <label
            className={`p-4 rounded-xl border cursor-pointer flex flex-col justify-between transition ${
              orgData.paymentMethod === 'Paystack'
                ? 'border-blue-700 bg-blue-50/50 ring-1 ring-blue-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="paymentMethod"
                value="Paystack"
                checked={orgData.paymentMethod === 'Paystack'}
                onChange={() => setOrgData({ ...orgData, paymentMethod: 'Paystack' })}
                className="mt-1"
              />
              <div>
                <span className="font-bold text-gray-900 block text-sm">
                  Instant Online Settlement (Paystack)
                </span>
                <span className="text-gray-500 text-[11px] mt-1 block">
                  Pay via Mobile Money (MTN, Telecel, AT) or Corporate Bank Card. Instant enrollment confirmation.
                </span>
              </div>
            </div>
          </label>

          <label
            className={`p-4 rounded-xl border cursor-pointer flex flex-col justify-between transition ${
              orgData.paymentMethod === 'Proforma Invoice'
                ? 'border-blue-700 bg-blue-50/50 ring-1 ring-blue-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="paymentMethod"
                value="Proforma Invoice"
                checked={orgData.paymentMethod === 'Proforma Invoice'}
                onChange={() => setOrgData({ ...orgData, paymentMethod: 'Proforma Invoice' })}
                className="mt-1"
              />
              <div>
                <span className="font-bold text-gray-900 block text-sm flex items-center gap-1.5">
                  <FaFileInvoiceDollar className="text-blue-700" />
                  Official Proforma Invoice / Bank Wire
                </span>
                <span className="text-gray-500 text-[11px] mt-1 block">
                  Generate stamped quotation with GCB & Stanbic bank account details for internal company purchase order processing.
                </span>
              </div>
            </div>
          </label>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Special Instructions / Fleet Notes (Optional)
          </label>
          <textarea
            rows={2}
            placeholder="Add any specific requirements (e.g. customized weekend practicals, fleet defensive training requirements)..."
            value={orgData.notes}
            onChange={(e) => setOrgData({ ...orgData, notes: e.target.value })}
            className="w-full p-2.5 rounded border border-gray-300 text-xs"
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm sm:text-base rounded-xl shadow-md transition flex items-center justify-center gap-2"
        >
          {submitting ? (
            <span>Processing Application...</span>
          ) : orgData.paymentMethod === 'Paystack' ? (
            <>
              <span>Proceed to Paystack Payment (GH₵ {totalAmountDue.toLocaleString()})</span>
              <FaArrowRight />
            </>
          ) : (
            <>
              <FaFileInvoiceDollar />
              <span>Generate Official Proforma Invoice (GH₵ {totalAmountDue.toLocaleString()})</span>
            </>
          )}
        </button>

        <p className="text-center text-[11px] text-gray-400 mt-2">
          Authorized on behalf of {orgData.companyName || 'your organization'}. DVLA Ghana accredited.
        </p>
      </div>
    </motion.form>
  );
};
