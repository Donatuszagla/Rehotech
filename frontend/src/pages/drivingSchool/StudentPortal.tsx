import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_STUDENT_PROFILE } from '../../graphql/queries';
import { STUDENT_LOGIN } from '../../graphql/mutations';
import { INITIAL_STUDENT_PROFILE, StudentProfile } from '../../graphql/mockData';
import {
  FaGraduationCap,
  FaVideo,
  FaCalendarCheck,
  FaCar,
  FaCheckCircle,
  FaDownload,
  FaPhoneAlt,
  FaWhatsapp,
  FaLock,
  FaSignOutAlt,
  FaClock,
} from 'react-icons/fa';
import { ShieldCheck, Award } from 'lucide-react';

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
    'Enrolment & Eye Test',
    'Theory (Zoom)',
    'Practical On-Wheel',
    'Mock Road Exam',
    'Official License',
  ];

  return (
    <div className="py-12 bg-slate-100 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {!isAuthenticated ? (
          /* Student Login Card */
          <div className="max-w-md mx-auto bg-white rounded-card shadow-ambient-lg border border-slate-200 p-8 sm:p-10 text-center animate-in fade-in">
            <div className="w-14 h-14 bg-reho-cobalt-50 text-reho-cobalt-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl shadow-sm">
              <FaLock />
            </div>

            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Rehotech Digital Ecosystem
            </span>
            <h1 className="text-2xl font-bold text-reho-navy-900 mt-1 mb-2">
              Student Portal Login
            </h1>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              Log in with your official Rehotech Student ID and registered phone number to manage lessons, mock exams, and zoom links.
            </p>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Student ID
                </label>
                <input
                  type="text"
                  required
                  value={inputStudentId}
                  onChange={(e) => setInputStudentId(e.target.value)}
                  placeholder="e.g. REHO-2026-049"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm font-mono"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Tip: Use default demo ID <strong className="text-reho-cobalt-600">REHO-2026-049</strong>
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Registered Phone / PIN
                </label>
                <input
                  type="password"
                  required
                  value={phoneOrPin}
                  onChange={(e) => setPhoneOrPin(e.target.value)}
                  placeholder="024 374 4631"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-reho-cobalt-500 text-sm"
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
                className="w-full py-3 bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white font-bold rounded-btn text-xs uppercase tracking-wider shadow-sm transition-colors"
              >
                {loginLoading ? 'Authenticating...' : 'Sign In To Dashboard'}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
              Not yet registered?{' '}
              <Link to="/driving-school/register" className="text-reho-cobalt-600 font-bold hover:underline">
                Register for a Course
              </Link>
            </div>
          </div>
        ) : (
          /* Authenticated Student Portal */
          <div className="space-y-6">
            {/* Top Student Header Card */}
            <div className="bg-reho-navy-950 text-white rounded-card shadow-ambient-lg p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-reho-cobalt-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-md">
                  {currentStudent.fullName.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] font-mono font-bold bg-reho-gold-500 text-reho-navy-950 px-2 py-0.5 rounded">
                      {currentStudent.studentId}
                    </span>
                    <span className="text-xs text-emerald-400 font-semibold flex items-center">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block mr-1"></span>
                      {currentStudent.status}
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-white mt-1">
                    {currentStudent.fullName}
                  </h1>
                  <p className="text-xs text-slate-400">
                    Enrolled in: <strong className="text-slate-200">{currentStudent.courseEnrolled}</strong> • {currentStudent.packageEnrolled}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-slate-800 pt-4 md:pt-0">
                <a
                  href="https://wa.me/233243744631"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-btn bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center transition-colors"
                >
                  <FaWhatsapp className="mr-1.5" /> Support Hotline
                </a>
                <button
                  onClick={handleLogout}
                  className="px-3.5 py-2 rounded-btn bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center transition-colors"
                >
                  <FaSignOutAlt className="mr-1.5" /> Sign Out
                </button>
              </div>
            </div>

            {/* 5-Step Progress Bar */}
            <div className="bg-white rounded-card shadow-ambient border border-slate-200 p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm text-slate-800 flex items-center">
                  <Award className="w-4 h-4 mr-2 text-reho-gold-500" />
                  Licensing Progression Tracker
                </h3>
                <span className="text-xs font-bold text-reho-cobalt-600">
                  Stage {currentStudent.completedStages} of 5 Completed
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {stages.map((stg, idx) => {
                  const isDone = idx < currentStudent.completedStages;
                  const isCurrent = idx === currentStudent.completedStages;
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        isDone
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : isCurrent
                          ? 'bg-reho-cobalt-50 border-reho-cobalt-300 text-reho-cobalt-700 ring-2 ring-reho-cobalt-500/20'
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}
                    >
                      <div className="text-[10px] font-bold uppercase tracking-wider mb-1">
                        Stage 0{idx + 1}
                      </div>
                      <div className="text-xs font-bold leading-tight">{stg}</div>
                      <div className="mt-2 text-[11px]">
                        {isDone ? (
                          <span className="text-emerald-600 font-bold flex items-center justify-center">
                            <FaCheckCircle className="mr-1" /> Done
                          </span>
                        ) : isCurrent ? (
                          <span className="text-reho-cobalt-600 font-bold">
                            In Progress
                          </span>
                        ) : (
                          <span className="text-slate-400">Pending</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Grid: Next Lesson & Test Readiness */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Col 1 & 2: Next Lesson Alert & Schedule */}
              <div className="lg:col-span-2 bg-white rounded-card shadow-ambient border border-slate-200 p-6 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-base text-reho-navy-900 flex items-center">
                    <FaCalendarCheck className="mr-2 text-reho-cobalt-600" />
                    Upcoming Training Appointment
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                    {currentStudent.nextLesson.type}
                  </span>
                </div>

                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3">
                  <h4 className="text-lg font-bold text-slate-800">
                    {currentStudent.nextLesson.title}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                    <div className="flex items-center space-x-2">
                      <FaClock className="text-reho-cobalt-600 shrink-0" />
                      <span>{currentStudent.nextLesson.date} at {currentStudent.nextLesson.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaCar className="text-emerald-600 shrink-0" />
                      <span>{currentStudent.nextLesson.instructor}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                      Location / Classroom Link:
                    </span>
                    {currentStudent.nextLesson.type.includes('Zoom') ? (
                      <a
                        href={currentStudent.nextLesson.linkOrLocation}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white rounded-btn text-xs font-bold transition-colors"
                      >
                        <FaVideo className="mr-2" /> Launch Zoom Classroom
                      </a>
                    ) : (
                      <span className="text-xs font-semibold text-slate-800 bg-white px-3 py-1.5 rounded border border-slate-200 inline-block">
                        📍 {currentStudent.nextLesson.linkOrLocation}
                      </span>
                    )}
                  </div>
                </div>

                {/* Study Materials */}
                <div className="pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Course Resources & DVLA Reference Guides
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <a
                      href="#download"
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Downloading official Ghana Highway Code & Road Signs PDF...');
                      }}
                      className="p-3 rounded-lg border border-slate-200 hover:border-reho-cobalt-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center justify-between group transition-colors"
                    >
                      <span className="truncate pr-2">Ghana Highway Code</span>
                      <FaDownload className="text-slate-400 group-hover:text-reho-cobalt-600 text-[11px]" />
                    </a>
                    <a
                      href="#download"
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Downloading DVLA Computerized Theory Exam Sample Questions...');
                      }}
                      className="p-3 rounded-lg border border-slate-200 hover:border-reho-cobalt-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center justify-between group transition-colors"
                    >
                      <span className="truncate pr-2">DVLA Mock Q&A</span>
                      <FaDownload className="text-slate-400 group-hover:text-reho-cobalt-600 text-[11px]" />
                    </a>
                    <a
                      href="#download"
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Downloading Rehotech Defensive Driving & Vehicle Checklist...');
                      }}
                      className="p-3 rounded-lg border border-slate-200 hover:border-reho-cobalt-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center justify-between group transition-colors"
                    >
                      <span className="truncate pr-2">Defensive Handbook</span>
                      <FaDownload className="text-slate-400 group-hover:text-reho-cobalt-600 text-[11px]" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Col 3: Readiness Score & Trainer Contact */}
              <div className="space-y-6">
                <div className="bg-white rounded-card shadow-ambient border border-slate-200 p-6 text-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    DVLA Examination Readiness
                  </h4>
                  <div className="w-24 h-24 rounded-full border-4 border-emerald-500 flex flex-col items-center justify-center mx-auto my-3 text-emerald-600 shadow-sm">
                    <span className="text-2xl font-bold font-display">
                      {currentStudent.theoryExamScore}%
                    </span>
                    <span className="text-[9px] uppercase font-bold text-slate-400">
                      Score
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-800">
                    Status: {currentStudent.mockTestStatus}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Eligible for official DVLA Road Safety practical booking.
                  </p>
                </div>

                {/* Trainer Contact Box */}
                <div className="bg-reho-navy-950 text-white rounded-card shadow-ambient border border-slate-800 p-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-reho-gold-400 mb-2 flex items-center">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                    Senior Instructor Desk
                  </h4>
                  <p className="text-xs text-slate-300 mb-4">
                    Have questions regarding your driving technique or need to reschedule your next lesson?
                  </p>
                  <div className="space-y-2">
                    <a
                      href="tel:0243744631"
                      className="w-full flex items-center justify-center py-2 px-3 bg-reho-cobalt-600 hover:bg-reho-cobalt-700 text-white text-xs font-bold rounded-btn transition-colors"
                    >
                      <FaPhoneAlt className="mr-2 text-[10px]" /> Call: 024 374 4631
                    </a>
                    <a
                      href="https://wa.me/233243744631"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-btn transition-colors"
                    >
                      <FaWhatsapp className="mr-2 text-sm" /> Instructor WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
