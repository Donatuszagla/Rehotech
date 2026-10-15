import React, { useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { SUBMIT_ENROLLMENT } from '../../graphql/mutations';
import { COURSES_DATA, PACKAGES_DATA } from '../../graphql/mockData';
import { FaCheckCircle, FaUpload, FaTrash, FaPhoneAlt, FaArrowRight } from 'react-icons/fa';

export const RegisterPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preSelectedCourse = searchParams.get('course') || COURSES_DATA[0].id;
  const preSelectedPkg = searchParams.get('package') || PACKAGES_DATA[1].id;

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

  // Passport Photo State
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

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (JPG or PNG).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('Photo must be less than 5 MB.');
      return;
    }
    setPassportPhoto(file);
    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setPassportPhoto(null);
    setPhotoPreview(null);
    if (photoInputRef.current) photoInputRef.current.value = '';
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
            whatsappNumber: formData.whatsappNumber || formData.phone,
            dateOfBirth: formData.dateOfBirth,
            gender: formData.gender,
            location: formData.location,
            idType: formData.idType,
            idNumber: formData.idNumber,
            idExpiry: formData.idExpiry,
            emergencyContactName: formData.emergencyContactName,
            emergencyContactRelation: formData.emergencyContactRelation,
            emergencyContactPhone: formData.emergencyContactPhone,
            courseId: formData.courseId,
            packageId: formData.packageId,
            transmission: formData.transmission,
            preferredTime: formData.preferredTime,
            paymentMethod: formData.paymentMethod,
            momoNumber: formData.momoNumber,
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
            Please fill in your details accurately to register for classes. Questions? Call{' '}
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
          /* Main Registration Form */
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-8"
          >
            {/* 1. Personal Details */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-4">
                1. Personal Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Full Name (as written on your ID) *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Kwame Mensah"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Phone Number (Calls & SMS) *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 024 123 4567"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    name="whatsappNumber"
                    value={formData.whatsappNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. 024 123 4567"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. kwame@example.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    required
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>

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

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Preferred Campus / Location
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
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-4">
                2. Identification Details (Ghana Card or Passport)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    ID Type *
                  </label>
                  <select
                    name="idType"
                    required
                    value={formData.idType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 bg-white"
                  >
                    <option value="Ghana Card">Ghana Card (National ID)</option>
                    <option value="Passport">Valid Ghanaian Passport</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    ID Number *
                  </label>
                  <input
                    type="text"
                    name="idNumber"
                    required
                    value={formData.idNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. GHA-712345678-9"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    ID Expiry Date
                  </label>
                  <input
                    type="date"
                    name="idExpiry"
                    value={formData.idExpiry}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>
              </div>
            </div>

            {/* 3. Emergency Contact Person */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-4">
                3. Emergency Contact Person
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Contact Full Name *
                  </label>
                  <input
                    type="text"
                    name="emergencyContactName"
                    required
                    value={formData.emergencyContactName}
                    onChange={handleInputChange}
                    placeholder="e.g. Mary Mensah"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Relationship *
                  </label>
                  <input
                    type="text"
                    name="emergencyContactRelation"
                    required
                    value={formData.emergencyContactRelation}
                    onChange={handleInputChange}
                    placeholder="e.g. Parent / Spouse / Sibling"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="emergencyContactPhone"
                    required
                    value={formData.emergencyContactPhone}
                    onChange={handleInputChange}
                    placeholder="e.g. 024 987 6543"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>
              </div>
            </div>

            {/* 4. Passport Photo Upload */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-4">
                4. Passport Photograph
              </h2>
              <p className="text-xs text-gray-500 mb-3">
                Upload a clear passport-sized photo with a plain white or light background (JPG or PNG, max 5MB).
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                {photoPreview ? (
                  <div className="relative w-32 h-36 border-2 border-blue-700 rounded overflow-hidden">
                    <img
                      src={photoPreview}
                      alt="Passport Preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={removePhoto}
                      className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full text-xs hover:bg-red-700"
                      title="Remove photo"
                    >
                      <FaTrash className="text-[10px]" />
                    </button>
                  </div>
                ) : (
                  <div className="w-32 h-36 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center text-gray-400 bg-gray-50 text-xs">
                    <FaUpload className="text-xl mb-1 text-gray-400" />
                    <span>No photo yet</span>
                  </div>
                )}

                <div className="space-y-2">
                  <input
                    type="file"
                    ref={photoInputRef}
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="text-xs text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  <p className="text-[11px] text-gray-400">
                    Required for your official student file and DVLA application form.
                  </p>
                </div>
              </div>
            </div>

            {/* 5. Course & Schedule */}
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
                    {COURSES_DATA.map((c) => (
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
                    {PACKAGES_DATA.map((p) => (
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

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Mobile Money Phone Number (if paying via MoMo)
                  </label>
                  <input
                    type="tel"
                    name="momoNumber"
                    value={formData.momoNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. 024 123 4567"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>
              </div>
            </div>

            {/* Price Summary & Submit */}
            <div className="bg-blue-50 border border-blue-200 rounded p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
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
                className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-3 rounded text-sm transition"
              >
                {loading ? 'Submitting Application...' : 'Submit Registration'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
