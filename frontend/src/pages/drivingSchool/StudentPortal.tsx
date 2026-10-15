import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_STUDENT_PROFILE } from '../../graphql/queries';
import { STUDENT_LOGIN } from '../../graphql/mutations';
import { INITIAL_STUDENT_PROFILE, StudentProfile } from '../../graphql/mockData';
import { FaCheckCircle, FaVideo, FaPhoneAlt, FaWhatsapp, FaSignOutAlt } from 'react-icons/fa';

export const StudentPortal: React.FC = () => {
  const [searchParams] = useSearchParams();
  const queryStudentId = searchParams.get('studentId') || 'REHO-2026-049';

  const [inputStudentId, setInputStudentId] = useState(queryStudentId);
  const [phoneOrPin, setPhoneOrPin] = useState('0243744631');
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [currentStudent, setCurrentStudent] = useState<StudentProfile>(
    INITIAL_STUDENT_PROFILE
  );

  const { data, refetch } = useQuery(GET_STUDENT_PROFILE, {
    variables: { studentId: inputStudentId },
    skip: !isAuthenticated,
  });

  const [studentLogin, { loading: loginLoading, error: loginError }] =
    useMutation(STUDENT_LOGIN);

  useEffect(() => {
    if (data?.studentProfile) {
      setCurrentStudent(data.studentProfile);
    }
  }, [data]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await studentLogin({
        variables: {
          studentId: inputStudentId,
          phoneOrPin: phoneOrPin,
        },
      });

      if (res.data?.studentLogin?.success) {
        setIsAuthenticated(true);
        if (res.data.studentLogin.student) {
          setCurrentStudent(res.data.studentLogin.student);
        }
        refetch({ studentId: inputStudentId });
      } else {
        alert(res.data?.studentLogin?.message || 'Invalid credentials');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const stages = [
    'Registration & Eye Test',
    'Zoom Theory',
    'Practical In-Car',
    'Mock Road Exam',
    'DVLA License Issued',
  ];

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {!isAuthenticated ? (
          /* Student Login Card */
          <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-lg p-8 shadow-sm text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">
              Rehotech Driving School
            </span>
            <h1 className="text-2xl font-bold text-gray-900 mt-3 mb-2">
              Student Portal Login
            </h1>
            <p className="text-xs text-gray-500 mb-6">
              Enter your Student ID and registered phone number to view your lessons and exam status.
            </p>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Student ID
                </label>
                <input
                  type="text"
                  required
                  value={inputStudentId}
                  onChange={(e) => setInputStudentId(e.target.value)}
                  placeholder="e.g. REHO-2026-049"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm font-mono focus:outline-none focus:border-blue-700"
                />
                <span className="text-[11px] text-gray-400 mt-1 block">
                  Demo ID: <strong className="text-blue-700">REHO-2026-049</strong>
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Registered Phone Number
                </label>
                <input
                  type="password"
                  required
                  value={phoneOrPin}
                  onChange={(e) => setPhoneOrPin(e.target.value)}
                  placeholder="024 374 4631"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                />
              </div>

              {loginError && (
                <div className="text-xs text-red-600 bg-red-50 p-2.5 rounded">
                  {loginError.message}
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-sm transition"
              >
                {loginLoading ? 'Signing In...' : 'Log In'}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-500">
              Not yet registered?{' '}
              <Link to="/driving-school/register" className="text-blue-700 font-semibold hover:underline">
                Register for a Course
              </Link>
            </div>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="space-y-6">
            {/* Top Student Header Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                {currentStudent.passportPhotoUrl ? (
                  <img
                    src={currentStudent.passportPhotoUrl}
                    alt={currentStudent.fullName}
                    className="w-16 h-16 rounded-full object-cover border-2 border-blue-700 shadow-sm shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 font-bold text-xl flex items-center justify-center shrink-0 border border-blue-200">
                    {currentStudent.fullName.charAt(0)}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                      {currentStudent.studentId}
                    </span>
                    <span className="text-xs text-green-700 font-medium bg-green-50 px-2 py-0.5 rounded">
                      ● {currentStudent.status}
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900">{currentStudent.fullName}</h1>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Enrolled in: <strong className="text-gray-800">{currentStudent.courseEnrolled}</strong> ({currentStudent.packageEnrolled})
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                <a
                  href="https://wa.me/233243744631"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded inline-flex items-center gap-1.5 transition"
                >
                  <FaWhatsapp /> Help Desk
                </a>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-medium rounded inline-flex items-center gap-1.5 transition"
                >
                  <FaSignOutAlt /> Sign Out
                </button>
              </div>
            </div>

            {/* 5-Step Progress Bar */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm text-gray-900">
                  Licensing Progression Tracker
                </h3>
                <span className="text-xs font-semibold text-blue-700">
                  Stage {currentStudent.completedStages} of 5 Completed
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {stages.map((stg, idx) => {
                  const isDone = idx < currentStudent.completedStages;
                  const isCurrent = idx === currentStudent.completedStages;
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded border text-center text-xs ${
                        isDone
                          ? 'bg-blue-50 border-blue-200 text-blue-900 font-semibold'
                          : isCurrent
                          ? 'border-blue-700 bg-white font-bold text-blue-700'
                          : 'bg-gray-50 border-gray-200 text-gray-400'
                      }`}
                    >
                      <div className="text-[10px] text-gray-400 font-normal mb-1">
                        Step 0{idx + 1}
                      </div>
                      <div className="leading-tight mb-1">{stg}</div>
                      <div>
                        {isDone ? (
                          <span className="text-blue-700 text-[11px]">✓ Done</span>
                        ) : isCurrent ? (
                          <span className="text-blue-700 text-[11px]">● In Progress</span>
                        ) : (
                          <span className="text-gray-400 text-[11px]">Pending</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Next Lesson Box */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-sm text-gray-900 mb-4">
                Upcoming Class / Lesson
              </h3>

              {currentStudent.nextLesson ? (
              <div className="bg-blue-50 border border-blue-200 rounded p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-blue-800 uppercase tracking-wider block">
                    {currentStudent.nextLesson.type}
                  </span>
                  <h4 className="font-bold text-base text-gray-900 mt-0.5">
                    {currentStudent.nextLesson.title}
                  </h4>
                  <p className="text-xs text-gray-600 mt-1">
                    {currentStudent.nextLesson.date} at {currentStudent.nextLesson.time} • Instructor: {currentStudent.nextLesson.instructor}
                  </p>
                </div>

                <a
                  href={currentStudent.nextLesson.linkOrLocation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-4 py-2.5 rounded transition inline-flex items-center gap-1.5"
                >
                  <FaVideo /> Join Zoom Classroom
                </a>
              </div>
              ) : (
                <p className="text-xs text-gray-400">No upcoming lesson scheduled.</p>
              )}
            </div>

            {/* Student Details / ID Info Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 text-sm">
              <h3 className="font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
                Registered Student Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-gray-500 block">Full Name:</span>
                  <span className="font-semibold text-gray-800">{currentStudent.fullName}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Phone Number:</span>
                  <span className="font-semibold text-gray-800">{currentStudent.phone}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Identity Document:</span>
                  <span className="font-semibold text-gray-800">
                    {currentStudent.idType || 'Ghana Card'}: {currentStudent.idNumber || 'GHA-721839201-4'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 block">Emergency Contact:</span>
                  <span className="font-semibold text-gray-800">
                    {currentStudent.emergencyContactName || 'Mary Otoo'} ({currentStudent.emergencyContactRelation || 'Spouse'})
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 block">Registration Date:</span>
                  <span className="font-semibold text-gray-800">{currentStudent.registrationDate}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Mock Exam Status:</span>
                  <span className="font-semibold text-blue-700">
                    {currentStudent.mockTestStatus || 'Scheduled'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
