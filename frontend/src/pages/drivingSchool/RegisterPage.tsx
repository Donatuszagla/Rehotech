import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { SUBMIT_ENROLLMENT } from '../../graphql/mutations';
import { COURSES_DATA, PACKAGES_DATA } from '../../graphql/mockData';
import confetti from 'canvas-confetti';
import {
  FaCheckCircle,
  FaArrowRight,
  FaArrowLeft,
  FaShieldAlt,
  FaMoneyBillWave,
  FaPhoneAlt,
  FaCalendarAlt,
  FaGraduationCap,
} from 'react-icons/fa';
import { ShieldCheck } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preSelectedCourse = searchParams.get('course') || COURSES_DATA[0].id;
  const preSelectedPkg = searchParams.get('package') || PACKAGES_DATA[1].id;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    dateOfBirth: '',
    gender: 'Male',
    location: 'Accra (East Legon)',
    courseId: preSelectedCourse,
    packageId: preSelectedPkg,
    transmission: 'Automatic',
    preferredTime: 'Weekend (Saturday & Sunday)',
    paymentMethod: 'MTN Mobile Money',
    momoNumber: '',
  });

  const [submitEnrollment, { loading }] = useMutation(SUBMIT_ENROLLMENT);
  const [submissionResult, setSubmissionResult] = useState<{
    referenceCode: string;
    studentId: string;
    amountDue: number;
    message: string;
  } | null>(null);

  const selectedCourse =
    COURSES_DATA.find((c) => c.id === formData.courseId) || COURSES_DATA[0];
  const selectedPackage =
    PACKAGES_DATA.find((p) => p.id === formData.packageId) || PACKAGES_DATA[1];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      window.scrollTo({ top: 150, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 150, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await submitEnrollment({
        variables: {
          input: {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            courseId: formData.courseId,
            packageId: formData.packageId,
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

        // Trigger celebratory confetti
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
        });
        window.scrollTo({ top: 100, behavior: 'smooth' });
      }
    } catch (err) {
      console.error('Error submitting enrollment:', err);
    }
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        {/* Header Title */}
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-reho-cobalt-600 bg-reho-cobalt-50 px-3 py-1 rounded-full border border-reho-cobalt-200">
            Division 1: Official Admission Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-reho-navy-900 mt-2 mb-2">
            Driving School Enrolment Wizard
          </h1>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Take the first step toward obtaining your authentic DVLA driver's license with Ghana's most structured training curriculum.
          </p>
        </div>

        {/* Success Screen */}
        {submissionResult ? (
          <div className="bg-white rounded-card shadow-ambient-lg border border-emerald-200 p-8 sm:p-12 text-center animate-in zoom-in-95">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl shadow-sm">
              <FaCheckCircle />
            </div>

            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Registration Successfully Recorded
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-reho-navy-900 mt-3 mb-2">
              Welcome to Rehotech Driving School!
            </h2>
            <p className="text-sm text-slate-600 max-w-lg mx-auto mb-8">
              {submissionResult.message}
            </p>

            {/* Reference Badge Card */}
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 max-w-md mx-auto text-left space-y-3 mb-8">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-xs text-slate-500 font-semibold">
                  Official Reference:
                </span>
                <span className="font-mono text-sm font-bold text-reho-cobalt-600">
                  {submissionResult.referenceCode}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-xs text-slate-500 font-semibold">
                  Assigned Student ID:
                </span>
                <span className="font-mono text-sm font-bold text-reho-navy-900 bg-reho-gold-100 px-2 py-0.5 rounded text-amber-900">
                  {submissionResult.studentId}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-xs text-slate-500 font-semibold">
                  Selected Package:
                </span>
                <span className="text-xs font-bold text-slate-800">
                  {selectedPackage.name}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-xs text-slate-700 font-bold">
                  Tuition Due:
                </span>
                <span className="text-lg font-bold text-reho-cobalt-600">
                  GH₵ {submissionResult.amountDue.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={`/driving-school/portal?studentId=${submissionResult.studentId}`}
                className="w-full sm:w-auto px-6 py-3 rounded-btn font-bold text-sm bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white shadow-md transition-colors"
              >
                Access Student Portal Dashboard
              </Link>
              <a
                href={`https://wa.me/233243744631?text=${encodeURIComponent(
                  `Hello Rehotech, I just registered with Student ID: ${submissionResult.studentId} and Reference: ${submissionResult.referenceCode}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-btn font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-colors"
              >
                Confirm on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          /* Multi-Step Wizard */
          <div className="bg-white rounded-card shadow-ambient-lg border border-slate-200 overflow-hidden">
            {/* Step Indicators */}
            <div className="grid grid-cols-3 border-b border-slate-200 text-center font-bold text-xs">
              <div
                className={`py-4 px-2 border-r border-slate-200 ${
                  step >= 1
                    ? 'bg-reho-cobalt-50 text-reho-cobalt-700 border-b-2 border-b-reho-cobalt-600'
                    : 'text-slate-400'
                }`}
              >
                1. Personal Details
              </div>
              <div
                className={`py-4 px-2 border-r border-slate-200 ${
                  step >= 2
                    ? 'bg-reho-cobalt-50 text-reho-cobalt-700 border-b-2 border-b-reho-cobalt-600'
                    : 'text-slate-400'
                }`}
              >
                2. Course & Schedule
              </div>
              <div
                className={`py-4 px-2 ${
                  step === 3
                    ? 'bg-reho-cobalt-50 text-reho-cobalt-700 border-b-2 border-b-reho-cobalt-600'
                    : 'text-slate-400'
                }`}
              >
                3. Payment & Submit
              </div>
            </div>

            <div className="p-6 sm:p-10">
              {/* Step 1: Personal Details */}
              {step === 1 && (
                <form onSubmit={handleNext} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Full Legal Name (as on Ghana Card) *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Samuel Kwame Mensah"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 focus:border-transparent text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 focus:border-transparent text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Active Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. 024 374 4631"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 focus:border-transparent text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        WhatsApp Contact (for updates)
                      </label>
                      <input
                        type="tel"
                        name="whatsappNumber"
                        value={formData.whatsappNumber}
                        onChange={handleInputChange}
                        placeholder="e.g. 024 374 4631"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 focus:border-transparent text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Gender
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                      >
                        <option>Male</option>
                        <option>Female</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Date of Birth *
                      </label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        required
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Preferred Training Hub
                      </label>
                      <select
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                      >
                        <option>Accra (East Legon / UPSA)</option>
                        <option>Kumasi (Ashanti HQ)</option>
                        <option>Virtual Theory Only (Nationwide)</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-btn font-bold text-xs uppercase tracking-wider bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white flex items-center transition-colors shadow-sm"
                    >
                      Continue to Course Selection <FaArrowRight className="ml-2" />
                    </button>
                  </div>
                </form>
              )}

              {/* Step 2: Course & Schedule */}
              {step === 2 && (
                <form onSubmit={handleNext} className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Select Training Course
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {COURSES_DATA.map((c) => (
                        <div
                          key={c.id}
                          onClick={() =>
                            setFormData({ ...formData, courseId: c.id })
                          }
                          className={`p-4 rounded-xl border cursor-pointer transition-all ${
                            formData.courseId === c.id
                              ? 'border-reho-cobalt-600 bg-reho-cobalt-50/60 ring-2 ring-reho-cobalt-600/30'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[11px] font-bold text-reho-cobalt-600 font-mono">
                              {c.code}
                            </span>
                            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-semibold">
                              {c.duration}
                            </span>
                          </div>
                          <h4 className="font-bold text-sm text-slate-900 mb-1">
                            {c.title}
                          </h4>
                          <p className="text-xs text-slate-500 line-clamp-2">
                            {c.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Select Package Tier
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {PACKAGES_DATA.slice(0, 3).map((pkg) => (
                        <div
                          key={pkg.id}
                          onClick={() =>
                            setFormData({ ...formData, packageId: pkg.id })
                          }
                          className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                            formData.packageId === pkg.id
                              ? 'border-reho-cobalt-600 bg-reho-cobalt-50/60 ring-2 ring-reho-cobalt-600/30'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              {pkg.period}
                            </span>
                            <h4 className="font-bold text-sm text-slate-900 mb-1">
                              {pkg.name}
                            </h4>
                          </div>
                          <div className="mt-3 pt-3 border-t border-slate-100 flex items-baseline space-x-1">
                            <span className="text-xs text-reho-gold-600 font-bold">GH₵</span>
                            <span className="text-xl font-bold font-display text-reho-navy-900">
                              {pkg.price.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Vehicle Transmission Preference
                      </label>
                      <select
                        name="transmission"
                        value={formData.transmission}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                      >
                        <option>Automatic Transmission</option>
                        <option>Manual Transmission</option>
                        <option>Both (Comprehensive Dual)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Preferred Lesson Slots
                      </label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
                      >
                        <option>Weekend Cohort (Saturdays & Sundays)</option>
                        <option>Weekday Mornings (7:00 AM - 10:00 AM)</option>
                        <option>Weekday Evenings (After 4:30 PM)</option>
                        <option>VIP Flexible On-Demand Scheduling</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-5 py-2.5 rounded-btn font-semibold text-xs text-slate-600 hover:bg-slate-100 flex items-center"
                    >
                      <FaArrowLeft className="mr-2" /> Back
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-btn font-bold text-xs uppercase tracking-wider bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white flex items-center transition-colors shadow-sm"
                    >
                      Proceed to Summary & Payment <FaArrowRight className="ml-2" />
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Payment & Summary */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Summary Box */}
                  <div className="bg-reho-navy-950 text-white rounded-xl p-6 border border-slate-800">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-reho-gold-400 mb-4 flex items-center">
                      <ShieldCheck className="w-4 h-4 mr-1.5" /> Order & Registration Summary
                    </h4>
                    <div className="space-y-2 text-xs border-b border-slate-800 pb-4">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Applicant:</span>
                        <span className="font-semibold text-white">{formData.fullName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Course Selected:</span>
                        <span className="font-semibold text-slate-200">{selectedCourse.title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Training Hub:</span>
                        <span className="text-slate-200">{formData.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Transmission & Timing:</span>
                        <span className="text-slate-200">{formData.transmission} • {formData.preferredTime}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4">
                      <div>
                        <span className="text-xs text-slate-400 block">Total Tuition Fee:</span>
                        <span className="text-[11px] text-emerald-400">Installments permitted (50% deposit)</span>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold font-display text-reho-gold-400">
                          GH₵ {selectedPackage.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Options */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Select Payment / Settlement Method
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                      {['MTN Mobile Money', 'Telecel Cash', 'AT Money / Bank Transfer'].map((m) => (
                        <div
                          key={m}
                          onClick={() => setFormData({ ...formData, paymentMethod: m })}
                          className={`p-3 rounded-lg border text-xs font-bold cursor-pointer text-center transition-all ${
                            formData.paymentMethod === m
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/30'
                              : 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50'
                          }`}
                        >
                          {m}
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Mobile Money Account / Wallet Phone Number
                      </label>
                      <input
                        type="tel"
                        name="momoNumber"
                        value={formData.momoNumber}
                        onChange={handleInputChange}
                        placeholder="e.g. 024 374 4631"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
                      />
                      <p className="text-[11px] text-slate-500 mt-1">
                        A payment prompt or official reference invoice will be dispatched upon clicking submit.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-5 py-2.5 rounded-btn font-semibold text-xs text-slate-600 hover:bg-slate-100 flex items-center"
                    >
                      <FaArrowLeft className="mr-2" /> Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-8 py-3.5 rounded-btn font-bold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 text-white flex items-center transition-colors shadow-ambient-lg disabled:opacity-50"
                    >
                      {loading ? 'Processing Admission...' : 'Confirm & Complete Enrolment'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
