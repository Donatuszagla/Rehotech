import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_STUDENT_PROFILE } from '../../graphql/queries';
import { STUDENT_LOGIN, UPLOAD_EYE_TEST } from '../../graphql/mutations';
import { INITIAL_STUDENT_PROFILE, StudentProfile } from '../../graphql/mockData';
import {
  FaCheckCircle,
  FaVideo,
  FaWhatsapp,
  FaSignOutAlt,
  FaPlay,
  FaBookOpen,
  FaCalendarAlt,
  FaClock,
  FaFileDownload,
  FaTimes,
  FaCloudUploadAlt,
  FaFilePdf,
  FaEye,
  FaSpinner,
  FaExternalLinkAlt,
} from 'react-icons/fa';

export const StudentPortal: React.FC = () => {
  const [searchParams] = useSearchParams();
  const queryStudentId = searchParams.get('studentId') || 'REHO-2026-049';

  const [inputStudentId, setInputStudentId] = useState(queryStudentId);
  const [phoneOrPin, setPhoneOrPin] = useState('0243744631');
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [currentStudent, setCurrentStudent] = useState<StudentProfile>(INITIAL_STUDENT_PROFILE);

  // ── Dev Mode State ────────────────────────────────────────────────────────
  const [devMode, setDevMode] = useState(true);
  const [activeStage, setActiveStage] = useState<number>(2); // 0-indexed: 0=Stage 1, 1=Stage 2, 2=Stage 3, 3=Stage 4, 4=Stage 5, 5=Stage 6

  // ── Eye Test Upload State ────────────────────────────────────────────────
  const [eyeTestFileUrl, setEyeTestFileUrl] = useState<string>('');
  const [eyeTestFileName, setEyeTestFileName] = useState<string>('');
  const [isUploadingEyeTest, setIsUploadingEyeTest] = useState(false);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState<string | null>(null);
  const [showReuploadBox, setShowReuploadBox] = useState(false);

  // ── Modals State ─────────────────────────────────────────────────────────
  const [selectedVideo, setSelectedVideo] = useState<{ title: string; videoUrl: string; module: string } | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<{ title: string; questions: { q: string; opts: string[]; answer: number }[] } | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [rescheduleModalOpen, setRescheduleModalOpen] = useState(false);
  const [rescheduleData, setRescheduleData] = useState({ date: 'Tuesday, 28 October 2026', time: '10:00 AM' });
  const [rescheduleSuccess, setRescheduleSuccess] = useState(false);
  const [askModalOpen, setAskModalOpen] = useState(false);
  const [askQuestionText, setAskQuestionText] = useState('');
  const [askSuccess, setAskSuccess] = useState(false);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);
  const [zoomRsvp, setZoomRsvp] = useState(false);
  const [loginFailMessage, setLoginFailMessage] = useState<string | null>(null);

  const { data, refetch } = useQuery(GET_STUDENT_PROFILE, {
    variables: { studentId: inputStudentId },
    skip: !isAuthenticated,
  });

  const [studentLogin, { loading: loginLoading, error: loginError }] = useMutation(STUDENT_LOGIN);
  const [uploadEyeTestMutation] = useMutation(UPLOAD_EYE_TEST);

  useEffect(() => {
    if (data?.studentProfile) {
      setCurrentStudent(data.studentProfile);
      if (!devMode) {
        setActiveStage(Math.max(0, Math.min(5, data.studentProfile.completedStages - 1)));
      }
    }
  }, [data, devMode]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginFailMessage(null);
    try {
      const res = await studentLogin({
        variables: {
          studentId: inputStudentId,
          phoneOrPin: phoneOrPin,
        },
      });

      if (res.data?.studentLogin?.success) {
        setLoginFailMessage(null);
        setIsAuthenticated(true);
        if (res.data.studentLogin.student) {
          setCurrentStudent(res.data.studentLogin.student);
          setActiveStage(Math.max(0, Math.min(5, res.data.studentLogin.student.completedStages - 1)));
        }
        refetch({ studentId: inputStudentId });
      } else {
        setLoginFailMessage(res.data?.studentLogin?.message || 'Invalid credentials. Please verify your Student ID and PIN.');
      }
    } catch (err: any) {
      console.error(err);
      setLoginFailMessage(err?.message || 'Connection error. Please try again or contact support.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleEyeTestFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setEyeTestFileName(file.name);
      // Generate clean simulated preview URL or read base64
      const reader = new FileReader();
      reader.onload = () => {
        setEyeTestFileUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadEyeTestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eyeTestFileUrl && !eyeTestFileName) return;

    setIsUploadingEyeTest(true);
    setUploadSuccessMessage(null);

    const uploadedUrl = eyeTestFileUrl || `/uploads/eyetest-${currentStudent.studentId}.pdf`;

    try {
      await uploadEyeTestMutation({
        variables: {
          studentId: currentStudent.studentId,
          eyeTestUrl: uploadedUrl,
        },
      });

      // Update local student profile state
      setCurrentStudent((prev) => ({
        ...prev,
        eyeTestUrl: uploadedUrl,
        eyeTestStatus: 'Pending Verification',
        eyeTestDate: 'Today',
      }));

      setUploadSuccessMessage('Eye test report uploaded successfully! Rehotech admissions desk will review and verify your results.');
      setShowReuploadBox(false);
      refetch({ studentId: currentStudent.studentId });
    } catch (err: any) {
      console.warn('Upload mutation fallback to local state:', err);
      setCurrentStudent((prev) => ({
        ...prev,
        eyeTestUrl: uploadedUrl,
        eyeTestStatus: 'Pending Verification',
        eyeTestDate: 'Today',
      }));
      setUploadSuccessMessage('Eye test report uploaded successfully! Rehotech admissions desk will review and verify your results.');
      setShowReuploadBox(false);
    } finally {
      setIsUploadingEyeTest(false);
    }
  };

  const stagesList = [
    { num: 1, title: 'Eye Test & Permit', subtitle: 'Upload & Permit' },
    { num: 2, title: 'Theory & Code', subtitle: '7 Modules' },
    { num: 3, title: 'Practical Sessions', subtitle: '8 Sessions' },
    { num: 4, title: 'Mock Exam', subtitle: 'Readiness Test' },
    { num: 5, title: 'Official DVLA Test', subtitle: 'CBT & Road Test' },
    { num: 6, title: 'License Issued', subtitle: 'Certification' },
  ];

  // ── Stage 2: DVLA Ghana Theory Curriculum ────────────────────────────────
  const theoryModules = [
    {
      id: 'mod-2.1',
      num: '2.1',
      title: 'Introduction to Driving & Legal Obligations',
      duration: '45 mins',
      format: 'Pre-recorded Video',
      status: 'Completed',
      score: '90%',
      summary: 'Driver licensing rules, road traffic regulations in Ghana, essential vehicle documentation (Roadworthiness, Insurance), and statutory liabilities.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      questions: [
        {
          q: 'Which Ghanaian authority is legally mandated to license drivers and test vehicles?',
          opts: ['National Road Safety Authority (NRSA)', 'Driver and Vehicle Licensing Authority (DVLA)', 'Ghana Police Service MTTD', 'Ministry of Roads and Transport'],
          answer: 1,
        },
        {
          q: 'What is the statutory validity period for a standard private vehicle roadworthiness certificate in Ghana?',
          opts: ['6 Months', '12 Months', '2 Years', '5 Years'],
          answer: 1,
        },
      ],
    },
    {
      id: 'mod-2.2',
      num: '2.2',
      title: 'Ghana Highway Code & Road Signs',
      duration: '90 mins',
      format: 'Pre-recorded Video + Quiz',
      status: 'Completed',
      score: '95%',
      summary: 'Detailed examination of regulatory signs (circular), warning signs (triangular), informative signs (rectangular), and road pavement markings.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      questions: [
        {
          q: 'What does a circular road sign with a red border signify?',
          opts: ['Warning of hazard ahead', 'Mandatory instruction or prohibition', 'Informative direction', 'School crossing zone'],
          answer: 1,
        },
        {
          q: 'What does a solid single white line along the center of the road indicate?',
          opts: ['Overtaking permitted', 'Do not cross or straddle the line to overtake', 'Designated parking', 'Transit corridor'],
          answer: 1,
        },
      ],
    },
    {
      id: 'mod-2.3',
      num: '2.3',
      title: 'Vehicle Mechanics & Daily Inspection Checks (POWDER)',
      duration: '60 mins',
      format: 'Pre-recorded Video',
      status: 'Completed',
      score: '88%',
      summary: 'Daily pre-trip inspection routine: Petrol/Fuel, Oil level, Water/Coolant, Damage assessment, Electrics/Lights, and Rubber/Tyres.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      questions: [
        {
          q: 'In the POWDER vehicle inspection acronym, what does "W" represent?',
          opts: ['Windshield wipers', 'Water and coolant levels', 'Wheel balancing', 'Window tint'],
          answer: 1,
        },
        {
          q: 'What is the legally required minimum tyre tread depth across Ghana?',
          opts: ['0.5 mm', '1.0 mm', '1.6 mm', '3.0 mm'],
          answer: 2,
        },
      ],
    },
    {
      id: 'mod-2.4',
      num: '2.4',
      title: 'Defensive Driving & Hazard Perception',
      duration: '90 mins',
      format: 'Pre-recorded Video + Quiz',
      status: 'In Progress',
      score: null,
      summary: 'The SIPDE method (Scan, Identify, Predict, Decide, Execute), safe following distances, blind spot monitoring, and hazard anticipation.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      questions: [
        {
          q: 'What is the recommended minimum following distance behind another vehicle in dry daylight conditions?',
          opts: ['1 Second', '2 to 3 Seconds', '5 Seconds', '10 Metres'],
          answer: 1,
        },
        {
          q: 'How should a driver manage a tailgating vehicle behind them?',
          opts: ['Brake abruptly to warn the driver', 'Accelerate beyond the speed limit', 'Maintain a steady pace and yield right of way when safe', 'Engage hazard flashers and sound horn'],
          answer: 2,
        },
      ],
    },
    {
      id: 'mod-2.5',
      num: '2.5',
      title: 'Driving Psychology: Fatigue, Distractions & DUI Regulations',
      duration: '45 mins',
      format: 'Pre-recorded Video',
      status: 'Pending',
      score: null,
      summary: 'Physiological effects of driver fatigue, cognitive distractions from mobile communication devices, and legal alcohol threshold enforcement.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      questions: [
        {
          q: 'What is the recommended action when experiencing severe drowsiness while operating a vehicle?',
          opts: ['Lower all windows and increase radio volume', 'Exit the roadway safely at an authorized service area and rest', 'Drive faster to reach destination quickly', 'Maintain intense focus on the centreline'],
          answer: 1,
        },
      ],
    },
    {
      id: 'mod-2.6',
      num: '2.6',
      title: 'Emergency Procedures, First Aid & Post-Crash Protocol',
      duration: '45 mins',
      format: 'Pre-recorded Video',
      status: 'Pending',
      score: null,
      summary: 'Securing the collision perimeter, emergency dispatch services in Ghana, correct advance warning triangle placement, and initial scene response.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      questions: [
        {
          q: 'At what minimum distance behind a disabled vehicle should the advance warning triangle be placed on a standard roadway?',
          opts: ['5 Metres', '15 Metres', '45 Metres', '100 Metres'],
          answer: 2,
        },
      ],
    },
    {
      id: 'mod-2.7',
      num: '2.7',
      title: 'DVLA Theory CBT Practice Simulator (100 Questions)',
      duration: '60 mins',
      format: 'Interactive Examination',
      status: 'Pending',
      score: null,
      summary: 'Standard touch-screen evaluation simulating the official DVLA computerized theory assessment. Minimum qualifying score is 75%.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      questions: [
        {
          q: 'What is the default statutory speed limit in built-up urban corridors in Ghana unless otherwise signposted?',
          opts: ['30 km/h', '50 km/h', '70 km/h', '80 km/h'],
          answer: 1,
        },
      ],
    },
  ];

  // ── Stage 3: Practical In-Car Sessions ───────────────────────────────────
  const practicalSessions = [
    {
      id: 'ses-3.1',
      session: 'Session 3.1',
      title: 'Cockpit Drill & Vehicle Controls (DSSSM)',
      instructor: 'Mr. David Mensah',
      vehicle: 'Certified Training Manual (Toyota Vitz)',
      date: '14 Oct 2026',
      time: '08:30 AM - 10:00 AM',
      status: 'Completed',
      notes: 'Mastered Doors, Seat, Steering, Seatbelt, and Mirrors routine. Proper pedal operation verified.',
    },
    {
      id: 'ses-3.2',
      session: 'Session 3.2',
      title: 'Starting Routine, Moving Off & Clutch Balance',
      instructor: 'Mr. David Mensah',
      vehicle: 'Certified Training Manual (Toyota Vitz)',
      date: '16 Oct 2026',
      time: '08:30 AM - 10:00 AM',
      status: 'Completed',
      notes: 'Controlled clutch biting point. Smooth transitions between gears 1, 2, and 3.',
    },
    {
      id: 'ses-3.3',
      session: 'Session 3.3',
      title: 'Steering Method & Road Positioning',
      instructor: 'Mr. David Mensah',
      vehicle: 'Certified Training Manual (Toyota Vitz)',
      date: '18 Oct 2026',
      time: '09:00 AM - 10:30 AM',
      status: 'Completed',
      notes: 'Pull-push steering method executed with proper lane discipline and clearance.',
    },
    {
      id: 'ses-3.4',
      session: 'Session 3.4',
      title: 'Junctions, Intersections & Roundabouts',
      instructor: 'Mr. David Mensah',
      vehicle: 'Certified Training Manual (Toyota Vitz)',
      date: '20 Oct 2026',
      time: '10:00 AM - 11:30 AM',
      status: 'Completed',
      notes: 'MSPSL routine (Mirrors, Signal, Position, Speed, Look) applied properly at bypass roundabout.',
    },
    {
      id: 'ses-3.5',
      session: 'Session 3.5',
      title: 'Precision Maneuvers: 3-Point Turn & Bay Parking',
      instructor: 'Mr. David Mensah',
      vehicle: 'Certified Training Manual (Toyota Vitz)',
      date: 'Tomorrow, Thursday',
      time: '10:00 AM - 11:30 AM',
      status: 'Scheduled',
      notes: 'Training Location: Rehotech Maneuver Facility. Focus on reverse parking and three-point turn.',
    },
    {
      id: 'ses-3.6',
      session: 'Session 3.6',
      title: 'Hill Starts & Gradient Handbrake Control',
      instructor: 'Mr. David Mensah',
      vehicle: 'Certified Training Manual (Toyota Vitz)',
      date: '24 Oct 2026',
      time: '09:00 AM - 10:30 AM',
      status: 'Upcoming',
      notes: 'Clutch hold and handbrake coordination on steep gradient without rollback.',
    },
    {
      id: 'ses-3.7',
      session: 'Session 3.7',
      title: 'Dual Carriageway & Highway Merging',
      instructor: 'Mr. David Mensah',
      vehicle: 'Certified Training Automatic (Toyota Corolla)',
      date: '26 Oct 2026',
      time: '08:00 AM - 10:00 AM',
      status: 'Upcoming',
      notes: 'Highway corridor entry, lane discipline, following distance, and safe overtaking protocol.',
    },
    {
      id: 'ses-3.8',
      session: 'Session 3.8',
      title: 'Complex Urban Traffic Navigation',
      instructor: 'Mr. David Mensah',
      vehicle: 'Certified Training Automatic (Toyota Corolla)',
      date: '28 Oct 2026',
      time: '09:00 AM - 11:00 AM',
      status: 'Upcoming',
      notes: 'High-density urban corridors, pedestrian crosswalks, commercial transit awareness, and defensive positioning.',
    },
  ];

  const handleOpenQuiz = (mod: typeof theoryModules[0]) => {
    setActiveQuiz({ title: `${mod.num} — ${mod.title}`, questions: mod.questions });
    setQuizAnswers({});
    setQuizScore(null);
  };

  const handleSelectQuizAnswer = (qIdx: number, optIdx: number) => {
    setQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;
    let correct = 0;
    activeQuiz.questions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.answer) correct++;
    });
    const percentage = Math.round((correct / activeQuiz.questions.length) * 100);
    setQuizScore(percentage);
  };

  const handleRescheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRescheduleSuccess(true);
    setTimeout(() => {
      setRescheduleSuccess(false);
      setRescheduleModalOpen(false);
    }, 1500);
  };

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!askQuestionText.trim()) return;
    setAskSuccess(true);
    setTimeout(() => {
      setAskSuccess(false);
      setAskQuestionText('');
      setAskModalOpen(false);
    }, 1800);
  };

  return (
    <div className="py-10 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {!isAuthenticated ? (
          /* Student Login Card */
          <div className="max-w-md mx-auto bg-white border border-gray-200 rounded p-8 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
              Rehotech Driving School
            </span>
            <h1 className="text-2xl font-bold text-gray-900 mt-3 mb-2">
              Student Portal Login
            </h1>
            <p className="text-xs text-gray-500 mb-6">
              Enter your Student ID and registered phone number to access your training modules and licensing records.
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
                <span className="text-xs text-gray-400 mt-1 block">
                  Reference ID: <strong className="text-blue-700">REHO-2026-049</strong>
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Registered Phone Number / PIN
                </label>
                <input
                  type="password"
                  required
                  value={phoneOrPin}
                  onChange={(e) => setPhoneOrPin(e.target.value)}
                  placeholder="024 374 4631 or last 4 digits"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                />
                <span className="text-xs text-gray-400 mt-1 block">
                  Demo PIN: <strong className="text-gray-600">0243744631</strong> or <strong className="text-gray-600">1234</strong>
                </span>
              </div>

              {(loginFailMessage || loginError) && (
                <div className="text-xs text-red-600 bg-red-50 p-2.5 rounded border border-red-200">
                  {loginFailMessage || loginError?.message}
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-sm transition"
              >
                {loginLoading ? 'Authenticating...' : 'Sign In'}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-500 space-y-2">
              <div>
                Not yet registered?{' '}
                <Link to="/driving-school/register" className="text-blue-700 font-semibold hover:underline">
                  Course Registration
                </Link>
              </div>
              <div className="pt-2 border-t border-gray-100 text-[11px]">
                Instructor or Staff Member?{' '}
                <Link to="/admin" className="text-blue-700 font-bold hover:underline">
                  Staff Control Center →
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <>
            {/* Student Header Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-2xs">
              <div className="flex items-center gap-5">
                {currentStudent.passportPhotoUrl ? (
                  <img
                    src={currentStudent.passportPhotoUrl}
                    alt={currentStudent.fullName}
                    className="w-20 h-20 rounded-xl object-cover border border-gray-300 shrink-0 shadow-2xs"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-xl bg-gray-100 text-gray-700 font-bold text-xl flex items-center justify-center shrink-0 border border-gray-300">
                    {currentStudent.fullName.charAt(0)}
                  </div>
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono text-xs font-semibold bg-gray-100 text-gray-800 px-2.5 py-0.5 rounded-md border border-gray-200">
                      {currentStudent.studentId}
                    </span>
                    <span className="text-xs text-gray-600 bg-gray-50 px-2.5 py-0.5 rounded-md border border-gray-200">
                      Status: {currentStudent.status}
                    </span>
                    <span className="text-xs text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200 font-semibold">
                      Owing: Gh₵ 0.00
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900">{currentStudent.fullName}</h1>
                  <p className="text-xs text-gray-500 mt-1">
                    Course: <strong className="text-gray-800 font-medium">{currentStudent.courseEnrolled}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                <button
                  onClick={() => setAskModalOpen(true)}
                  className="px-3.5 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition"
                >
                  <FaWhatsapp className="text-gray-600" /> Instructor
                </button>
                <button
                  onClick={handleLogout}
                  className="px-3.5 py-2 border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-medium rounded-lg inline-flex items-center gap-1.5 transition"
                >
                  <FaSignOutAlt /> Sign Out
                </button>
              </div>
            </div>

            {/* 6-Step Licensing Progression */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-2xs">
              <div className="flex justify-between items-center mb-5">
                <div>
                  <h3 className="font-bold text-sm text-gray-900">
                    Licensing Progression
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Stage {Math.min(6, currentStudent.completedStages)} of 6 Completed
                  </p>
                </div>
                <span className="text-xs text-blue-700 font-semibold bg-blue-50 px-3 py-1 rounded-full">
                  Stage {activeStage + 1} Selected
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {stagesList.map((stg, idx) => {
                  const isDone = idx < currentStudent.completedStages;
                  const isCurrent = idx === currentStudent.completedStages - 1;
                  const isSelected = activeStage === idx;

                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveStage(idx)}
                      className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${isSelected
                        ? 'border-blue-700 bg-blue-50/50 text-blue-950 font-semibold shadow-xs'
                        : isDone
                          ? 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100/70'
                          : isCurrent
                            ? 'border-gray-400 bg-white text-gray-900 font-semibold'
                            : 'bg-white border-gray-200 text-gray-400 hover:bg-gray-50'
                        }`}
                    >
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="text-gray-400">0{stg.num}</span>
                        {isDone ? (
                          <span className="text-emerald-700 font-medium">Done</span>
                        ) : isCurrent ? (
                          <span className="text-blue-700 font-medium">Current</span>
                        ) : (
                          <span className="text-gray-400">Pending</span>
                        )}
                      </div>
                      <div className="text-xs font-bold leading-tight text-gray-900">
                        {stg.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Current Lesson / Video Delivery Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-2xs space-y-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-gray-100 pb-4">
                <div>
                  <span className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider block">
                    Current Training Assignment
                  </span>
                  <h3 className="font-bold text-lg text-gray-900 mt-1">
                    {currentStudent.nextLesson?.title || 'Course Orientation'}
                  </h3>
                </div>
                <span className="text-xs bg-gray-100 text-gray-700 border border-gray-200 px-3 py-1 rounded-full font-medium">
                  Video Module
                </span>
              </div>

              {currentStudent.nextLesson ? (
                <div className="border border-gray-200 bg-gray-50/70 rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-gray-600">
                    <div>
                      <span className="font-semibold text-gray-800">Module:</span>{' '}
                      {currentStudent.nextLesson.type}
                    </div>
                    <div>
                      <span className="font-semibold text-gray-800">Schedule:</span>{' '}
                      {currentStudent.nextLesson.date} at {currentStudent.nextLesson.time}
                    </div>
                    <div>
                      <span className="font-semibold text-gray-800">Instructor:</span>{' '}
                      {currentStudent.nextLesson.instructor}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-gray-200/80">
                    <button
                      onClick={() =>
                        setSelectedVideo({
                          title: currentStudent.nextLesson?.title || 'Lesson Video',
                          videoUrl: currentStudent.nextLesson?.videoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                          module: currentStudent.nextLesson?.type || 'Theory & Practical Prep',
                        })
                      }
                      className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs rounded-lg transition inline-flex items-center gap-1.5 shadow-xs"
                    >
                      <FaPlay className="text-[9px]" /> Watch Video
                    </button>

                    <button
                      onClick={() => setAskModalOpen(true)}
                      className="px-4 py-2 border border-gray-300 hover:bg-white text-gray-700 font-semibold text-xs rounded-lg transition inline-flex items-center gap-1.5"
                    >
                      Ask Question
                    </button>

                    {currentStudent.nextLesson.hasLiveQA && (
                      <button
                        onClick={() => setZoomRsvp(!zoomRsvp)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-lg transition inline-flex items-center gap-1.5 border ${zoomRsvp
                          ? 'bg-blue-50 text-blue-800 border-blue-200 font-semibold'
                          : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                          }`}
                      >
                        <FaVideo className="text-[10px]" />
                        {zoomRsvp ? 'Attending Q&A' : 'Live Q&A RSVP'}
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-gray-400">No active assignment scheduled.</p>
              )}
            </div>

            {/* STAGE 1: EYE TEST UPLOAD & DVLA LEARNER'S PERMIT */}
            {activeStage === 0 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-2xs space-y-6">
                <div className="border-b border-gray-200 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <h3 className="font-bold text-base text-gray-900">
                      Medical Eye Test & DVLA Learner's Permit
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Upload your certified optometrist results for admin verification & permit clearance.
                    </p>
                  </div>
                  <div>
                    {currentStudent.eyeTestStatus === 'Approved' ? (
                      <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
                        <FaCheckCircle className="text-emerald-600 text-xs" /> Approved & Verified
                      </span>
                    ) : currentStudent.eyeTestStatus === 'Pending Verification' ? (
                      <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 inline-flex items-center gap-1.5">
                        <FaClock className="text-amber-600 text-xs" /> Pending Verification
                      </span>
                    ) : currentStudent.eyeTestStatus === 'Rejected' ? (
                      <span className="text-xs font-semibold text-rose-800 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 inline-flex items-center gap-1.5">
                        Needs Attention
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                        Not Uploaded
                      </span>
                    )}
                  </div>
                </div>

                {uploadSuccessMessage && (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center justify-between">
                    <span className="flex items-center gap-2 font-medium">
                      <FaCheckCircle className="text-emerald-600 text-sm" />
                      {uploadSuccessMessage}
                    </span>
                    <button
                      onClick={() => setUploadSuccessMessage(null)}
                      className="text-emerald-700 font-bold hover:underline"
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                {/* Upload & Verification Section */}
                <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/70 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-900">
                      <FaEye className="text-blue-700" />
                      <span>Certified Medical Eye Test Result</span>
                    </div>
                    {currentStudent.eyeTestDate && (
                      <span className="text-[11px] text-gray-400">Date: {currentStudent.eyeTestDate}</span>
                    )}
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    Per DVLA regulations, applicants must take a standard visual acuity test at an accredited eye clinic or hospital. Upload your doctor-signed result slip here so our admissions desk can verify and approve it.
                  </p>

                  {/* If Approved */}
                  {currentStudent.eyeTestStatus === 'Approved' && (
                    <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs">
                      <div className="space-y-0.5">
                        <div className="font-semibold text-emerald-900 flex items-center gap-1.5">
                          <FaCheckCircle className="text-emerald-600" />
                          <span>Medical Clearance Verified & Approved</span>
                        </div>
                        <p className="text-emerald-700 text-[11px]">
                          {currentStudent.eyeTestNotes || 'Optometrist verification confirmed: 20/20 visual standard for Class B driver license.'}
                        </p>
                      </div>
                      {currentStudent.eyeTestUrl && (
                        <a
                          href={currentStudent.eyeTestUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-white border border-emerald-300 text-emerald-800 font-medium rounded-md hover:bg-emerald-50 transition inline-flex items-center gap-1 shrink-0"
                        >
                          <FaFilePdf className="text-xs text-rose-600" /> View Result Slip
                        </a>
                      )}
                    </div>
                  )}

                  {/* If Pending Verification */}
                  {currentStudent.eyeTestStatus === 'Pending Verification' && !showReuploadBox && (
                    <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs">
                      <div className="space-y-0.5">
                        <div className="font-semibold text-amber-900 flex items-center gap-1.5">
                          <FaClock className="text-amber-600" />
                          <span>Document Under Review by Admissions Desk</span>
                        </div>
                        <p className="text-amber-700 text-[11px]">
                          Your eye test slip is currently queued for administrative verification. Clearance typically updates within 24 business hours.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {currentStudent.eyeTestUrl && (
                          <a
                            href={currentStudent.eyeTestUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 bg-white border border-amber-300 text-amber-900 font-medium rounded-md hover:bg-amber-50 transition inline-flex items-center gap-1"
                          >
                            <FaFilePdf className="text-xs text-rose-600" /> Preview Slip
                          </a>
                        )}
                        <button
                          onClick={() => setShowReuploadBox(true)}
                          className="px-3 py-1.5 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-md transition"
                        >
                          Re-upload
                        </button>
                      </div>
                    </div>
                  )}

                  {/* If Rejected */}
                  {currentStudent.eyeTestStatus === 'Rejected' && !showReuploadBox && (
                    <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs">
                      <div className="space-y-0.5">
                        <div className="font-semibold text-rose-900 flex items-center gap-1.5">
                          <span>Verification Unsuccessful</span>
                        </div>
                        <p className="text-rose-700 text-[11px]">
                          Note: {currentStudent.eyeTestNotes || 'Document was unclear or missing clinic stamp. Please upload a clear photo or PDF.'}
                        </p>
                      </div>
                      <button
                        onClick={() => setShowReuploadBox(true)}
                        className="px-3 py-1.5 bg-rose-700 hover:bg-rose-800 text-white font-semibold rounded-md transition shrink-0"
                      >
                        Upload Revised Slip
                      </button>
                    </div>
                  )}

                  {/* Upload Form (Shown when Not Uploaded, or user clicks re-upload/revised) */}
                  {(currentStudent.eyeTestStatus === 'Not Uploaded' || !currentStudent.eyeTestStatus || showReuploadBox) && (
                    <form onSubmit={handleUploadEyeTestSubmit} className="space-y-3 pt-2">
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-5 text-center bg-white hover:border-blue-700 transition">
                        <FaCloudUploadAlt className="text-3xl text-gray-400 mx-auto mb-2" />
                        <label className="cursor-pointer">
                          <span className="text-xs font-semibold text-blue-700 hover:underline">
                            Choose eye test slip file
                          </span>
                          <span className="text-xs text-gray-500"> (PDF, JPG, or PNG up to 10MB)</span>
                          <input
                            type="file"
                            accept="image/*,application/pdf"
                            onChange={handleEyeTestFileSelect}
                            className="hidden"
                          />
                        </label>
                        {eyeTestFileName && (
                          <div className="mt-2 text-xs font-medium text-gray-800 flex items-center justify-center gap-1.5">
                            <FaFilePdf className="text-rose-600 text-xs" />
                            <span>Selected: {eyeTestFileName}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-gray-400">
                          {eyeTestFileName ? 'Ready to upload' : 'Select a clear scan or photo of your report'}
                        </span>
                        <div className="flex items-center gap-2">
                          {showReuploadBox && (
                            <button
                              type="button"
                              onClick={() => setShowReuploadBox(false)}
                              className="px-3.5 py-1.5 border border-gray-300 text-gray-600 text-xs rounded-lg hover:bg-gray-50"
                            >
                              Cancel
                            </button>
                          )}
                          <button
                            type="submit"
                            disabled={!eyeTestFileName || isUploadingEyeTest}
                            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white font-semibold rounded-lg text-xs transition inline-flex items-center gap-1.5 shadow-xs"
                          >
                            {isUploadingEyeTest ? (
                              <>
                                <FaSpinner className="animate-spin text-xs" /> Uploading...
                              </>
                            ) : (
                              'Upload Result Slip'
                            )}
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>

                {/* DVLA Learner's Permit Status Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/60 space-y-1.5">
                    <div className="flex justify-between items-center font-semibold text-gray-800">
                      <span>DVLA Learner's Permit</span>
                      <span className={currentStudent.eyeTestStatus === 'Approved' ? 'text-emerald-700 font-bold' : 'text-amber-700 font-bold'}>
                        {currentStudent.eyeTestStatus === 'Approved' ? 'Issued' : 'Pending Verification'}
                      </span>
                    </div>
                    <div className="text-gray-400 font-mono text-[11px]">
                      {currentStudent.eyeTestStatus === 'Approved' ? 'Permit: DVLA-LP-2026-44021' : 'Awaiting medical clearance approval'}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/60 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-semibold text-gray-800 block">Registration Slip</span>
                      <span className="text-[11px] text-gray-400 font-mono">REHO-ADMIT-2026-049</span>
                    </div>
                    <button
                      onClick={() => alert('Downloading official Rehotech Enrollment & Registration Slip...')}
                      className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg text-xs transition shadow-xs"
                    >
                      Download Slip
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STAGE 2: THEORY & HIGHWAY CODE */}
            {activeStage === 1 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-2xs space-y-6">
                <div className="border-b border-gray-200 pb-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-base text-gray-900">
                      Theory & Ghana Highway Code
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">7 DVLA curriculum modules.</p>
                  </div>
                  <span className="text-xs font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                    3 of 7 Completed
                  </span>
                </div>

                <div className="space-y-3">
                  {theoryModules.map((mod) => (
                    <div
                      key={mod.id}
                      className="border border-gray-200 rounded-xl p-4 hover:border-blue-200 transition bg-white"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                              Module {mod.num}
                            </span>
                            <span className="text-xs text-gray-400">
                              {mod.duration}
                            </span>
                            {mod.status === 'Completed' && (
                              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                Completed ({mod.score})
                              </span>
                            )}
                            {mod.status === 'In Progress' && (
                              <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                                In Progress
                              </span>
                            )}
                            {mod.status === 'Pending' && (
                              <span className="text-[11px] text-gray-400">Pending</span>
                            )}
                          </div>

                          <h4 className="font-semibold text-sm text-gray-900">{mod.title}</h4>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() =>
                              setSelectedVideo({
                                title: mod.title,
                                videoUrl: mod.videoUrl,
                                module: `Module ${mod.num}`,
                              })
                            }
                            className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg transition inline-flex items-center gap-1.5 shadow-xs"
                          >
                            <FaPlay className="text-[9px]" /> Watch
                          </button>
                          <button
                            onClick={() => handleOpenQuiz(mod)}
                            className="px-3.5 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg transition"
                          >
                            Quiz
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STAGE 3: PRACTICAL IN-CAR TRAINING */}
            {activeStage === 2 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-2xs space-y-6">
                <div className="border-b border-gray-200 pb-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-base text-gray-900">
                      Practical In-Car Training
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">8 in-car driving sessions.</p>
                  </div>
                  <button
                    onClick={() => setRescheduleModalOpen(true)}
                    className="px-3.5 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg transition inline-flex items-center gap-1.5"
                  >
                    <FaCalendarAlt className="text-xs text-gray-500" /> Reschedule
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {practicalSessions.map((ses) => (
                    <div
                      key={ses.id}
                      className={`p-4 rounded-xl border transition space-y-3 ${ses.status === 'Scheduled'
                        ? 'border-blue-700 bg-blue-50/20'
                        : 'border-gray-200 bg-white'
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-700">
                          {ses.session}
                        </span>
                        <span className={`text-[11px] px-2 py-0.5 rounded border ${ses.status === 'Completed'
                          ? 'bg-gray-100 text-gray-700 border-gray-200'
                          : ses.status === 'Scheduled'
                            ? 'bg-blue-50 text-blue-700 border-blue-200 font-semibold'
                            : 'bg-gray-50 text-gray-500 border-gray-200'
                          }`}>
                          {ses.status}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-semibold text-sm text-gray-900">{ses.title}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {ses.instructor} • Toyota Vitz
                        </p>
                      </div>

                      <div className="flex justify-between items-center text-xs text-gray-500 pt-2 border-t border-gray-100">
                        <span>{ses.date} at {ses.time}</span>
                        {ses.status === 'Scheduled' && (
                          <button
                            onClick={() => setRescheduleModalOpen(true)}
                            className="text-blue-700 font-semibold hover:underline"
                          >
                            Reschedule
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STAGE 4: INTERNAL MOCK ROAD EXAM */}
            {activeStage === 3 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-2xs space-y-6">
                <div className="border-b border-gray-200 pb-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-base text-gray-900">
                      Internal Mock Road Exam
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">Comprehensive DVLA test readiness simulation.</p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Passed (94%)
                  </span>
                </div>

                <div className="border border-gray-200 bg-gray-50/70 rounded-xl p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-gray-200 pb-3">
                    <div>
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Evaluation Scorecard</span>
                      <h4 className="text-xl font-bold text-gray-900">94 / 100</h4>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 bg-emerald-700 text-white rounded-lg">
                      Clearance: Approved for Official DVLA Test
                    </span>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed italic">
                    "Candidate displayed high procedural compliance, mirror observation discipline, and road positioning. Recommendation for official DVLA test scheduling approved."
                  </p>

                  <div className="text-xs text-gray-500 pt-1">
                    Chief Examiner: <strong className="text-gray-800">Mr. Stephen Otoo</strong>
                  </div>
                </div>

                {/* Sub-components breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-1">
                    <div className="flex justify-between font-semibold text-gray-800">
                      <span>Theory CBT Mock</span>
                      <span className="text-blue-700 font-bold">96%</span>
                    </div>
                    <span className="text-[11px] text-gray-400">29/30 questions correct</span>
                  </div>

                  <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-1">
                    <div className="flex justify-between font-semibold text-gray-800">
                      <span>Yard Maneuvers</span>
                      <span className="text-blue-700 font-bold">92%</span>
                    </div>
                    <span className="text-[11px] text-gray-400">Reverse, parking & inclines</span>
                  </div>

                  <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-1">
                    <div className="flex justify-between font-semibold text-gray-800">
                      <span>In-Traffic Circuit</span>
                      <span className="text-blue-700 font-bold">94%</span>
                    </div>
                    <span className="text-[11px] text-gray-400">Highway merging & junctions</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs">
                  <div>
                    <span className="font-bold text-blue-950 block">Evaluation Complete</span>
                    <span className="text-blue-800">
                      Your test readiness is verified. Continue to Stage 5 to view your official DVLA testing date and escort details.
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveStage(4)}
                    className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg text-xs transition shadow-xs whitespace-nowrap"
                  >
                    View Stage 5: DVLA Test →
                  </button>
                </div>
              </div>
            )}

            {/* STAGE 5: OFFICIAL DVLA ROAD TEST */}
            {activeStage === 4 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-2xs space-y-6">
                <div className="border-b border-gray-200 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <h3 className="font-bold text-base text-gray-900">
                      Official DVLA Driving Test
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Statutory computerized theory examination and practical road test with DVLA testing officer.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-blue-800 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                    {currentStudent.dvlaTestStatus || 'Scheduled & Escort Confirmed'}
                  </span>
                </div>

                {/* Appointment Schedule & Logistics Card */}
                <div className="border border-gray-200 bg-gray-50/70 rounded-xl p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-gray-200 pb-3">
                    <div>
                      <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">Appointment Confirmation</span>
                      <h4 className="text-lg font-bold text-gray-900 mt-0.5">
                        Friday, 31 October 2026 • 09:00 AM Prompt
                      </h4>
                    </div>
                    <div className="font-mono text-xs bg-white px-3 py-1 rounded-md border border-gray-300 text-gray-800 font-semibold">
                      Code: DVLA-EXAM-2026-8819
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-gray-400 block text-[11px]">Testing Center:</span>
                      <span className="font-bold text-gray-800">Greater Accra Regional DVLA Hub (37 Depot)</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">Assigned Test Vehicle:</span>
                      <span className="font-bold text-gray-800">Rehotech Dual-Control Fleet (Toyota Vitz)</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">Rehotech Escort:</span>
                      <span className="font-bold text-gray-800">Mr. David Mensah (Senior Instructor)</span>
                    </div>
                  </div>
                </div>

                {/* Two-Part Testing Structure */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900">Part A: Computerized Theory Exam</span>
                      <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                        Pass Mark: 70%
                      </span>
                    </div>
                    <p className="text-gray-500 leading-relaxed text-[11px]">
                      30 questions on Ghana Highway Code regulations, traffic priority signs, and hazard perception on DVLA touchscreen terminals.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900">Part B: In-Traffic Practical Road Test</span>
                      <span className="text-blue-700 font-semibold bg-blue-50 px-2 py-0.5 rounded text-[11px]">
                        Rehotech Vehicle
                      </span>
                    </div>
                    <p className="text-gray-500 leading-relaxed text-[11px]">
                      Practical road driving circuit accompanied by certified DVLA testing officer, evaluating parking, junction turns, and speed control.
                    </p>
                  </div>
                </div>

                {/* Logistics & Instructions Card */}
                <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/70 space-y-2 text-xs">
                  <span className="font-bold text-gray-900 block">Candidate Instructions for Test Day:</span>
                  <ul className="space-y-1 text-gray-600 list-disc list-inside text-[11px]">
                    <li>Bring your original Ghana Card and official registration slip.</li>
                    <li>Arrive at Rehotech East Legon hub 45 minutes prior (08:15 AM) for pre-exam orientation.</li>
                    <li>Your dedicated instructor will accompany you to the testing bay with the familiar school car.</li>
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    onClick={() =>
                      alert(
                        'Official DVLA Examination Slip\n\nCandidate: ' +
                          currentStudent.fullName +
                          '\nID: ' +
                          currentStudent.studentId +
                          '\nConfirmation Code: DVLA-EXAM-2026-8819\nCenter: Greater Accra DVLA Hub\nDate: 31 October 2026\nVehicle: Rehotech Training Car'
                      )
                    }
                    className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg text-xs transition shadow-xs inline-flex items-center gap-1.5"
                  >
                    <FaFileDownload className="text-xs" /> Download DVLA Test Slip (PDF)
                  </button>

                  <a
                    href="https://wa.me/233243744631?text=Hello%20Rehotech%20Testing%20Coordinator,%20I%20have%20a%20question%20regarding%20my%20official%20DVLA%20road%20test%20appointment."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg text-xs transition inline-flex items-center gap-1.5"
                  >
                    <FaWhatsapp className="text-gray-600" /> Contact Escort Coordinator
                  </a>
                </div>
              </div>
            )}

            {/* STAGE 6: DRIVER'S LICENSE ISSUED & CERTIFICATION */}
            {activeStage === 5 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-2xs space-y-6">
                <div className="border-b border-gray-200 pb-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-base text-gray-900">
                      Driver's License & Certification
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">Official licensing credentials and graduate certification.</p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Licensed & Certified
                  </span>
                </div>

                <div className="border border-gray-200 bg-gray-50/70 rounded-xl p-5 space-y-4">
                  <div>
                    <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">Milestone Achievement</span>
                    <h4 className="text-lg font-bold text-gray-900 mt-1">
                      DVLA Class B Driver's License Issued
                    </h4>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pt-3 border-t border-gray-200">
                    <div>
                      <span className="text-gray-400 block text-[11px]">License Card:</span>
                      <span className="font-mono font-bold text-gray-800">GHA-DL-2026-904128</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">Class:</span>
                      <span className="font-bold text-gray-800">Class B Private</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">Validity:</span>
                      <span className="font-bold text-gray-800">10 Years</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">Status:</span>
                      <span className="font-semibold text-emerald-700">Ready for Collection</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-3">
                    <h4 className="font-bold text-gray-900">Certificate of Competence</h4>
                    <p className="text-gray-500">Accredited completion certificate issued by Rehotech Driving School.</p>
                    <button
                      onClick={() => setCertificateModalOpen(true)}
                      className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg text-xs transition inline-flex items-center gap-1.5 shadow-xs"
                    >
                      <FaFileDownload className="text-xs" /> View Certificate
                    </button>
                  </div>

                  <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-3">
                    <h4 className="font-bold text-gray-900">Physical Card Collection</h4>
                    <p className="text-gray-500">Collect at East Legon office or request courier delivery.</p>
                    <a
                      href="https://wa.me/233243744631?text=Hello%20Rehotech,%20I%20would%20like%20to%20arrange%20collection%20of%20my%20DVLA%20license%20card."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg text-xs transition inline-flex items-center gap-1.5"
                    >
                      <FaWhatsapp className="text-gray-600" /> Arrange Delivery
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Student Administrative Metadata */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 text-xs shadow-2xs space-y-4">
              <h3 className="font-bold text-sm text-gray-900 pb-3 border-b border-gray-100">
                Student Record
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-6 text-gray-600">
                <div>
                  <span className="text-gray-400 block text-[11px] mb-0.5">Full Name</span>
                  <span className="font-semibold text-gray-800">{currentStudent.fullName}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px] mb-0.5">Phone Number</span>
                  <span className="font-semibold text-gray-800">{currentStudent.phone}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px] mb-0.5">Email</span>
                  <span className="font-semibold text-gray-800">{currentStudent.email}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px] mb-0.5">ID Document</span>
                  <span className="font-semibold text-gray-800">
                    {currentStudent.idType || 'Ghana Card'}: {currentStudent.idNumber || 'GHA-721839201-4'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px] mb-0.5">Emergency Contact</span>
                  <span className="font-semibold text-gray-800">
                    {currentStudent.emergencyContactName || 'Mary Otoo'} ({currentStudent.emergencyContactRelation || 'Spouse'})
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px] mb-0.5">Emergency Phone</span>
                  <span className="font-semibold text-gray-800">
                    {currentStudent.emergencyContactPhone || '055 123 4567'}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── MODALS (CLEAN & PROFESSIONAL) ─────────────────────────────────── */}

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded max-w-2xl w-full overflow-hidden shadow-lg border border-gray-300">
            <div className="p-3.5 border-b border-gray-200 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  {selectedVideo.module}
                </span>
                <h4 className="font-bold text-sm text-gray-900">{selectedVideo.title}</h4>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded"
              >
                <FaTimes />
              </button>
            </div>

            <div className="aspect-video bg-black relative">
              <iframe
                src={`${selectedVideo.videoUrl}?autoplay=1`}
                title={selectedVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-3.5 bg-gray-50 flex items-center justify-between text-xs">
              <span className="text-gray-500">Self-paced training video. Review as needed before attempting the quiz.</span>
              <button
                onClick={() => setSelectedVideo(null)}
                className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Module Quiz Modal */}
      {activeQuiz && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded max-w-xl w-full p-6 shadow-lg border border-gray-300 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200 mb-4">
              <div>
                <span className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider block">
                  Knowledge Evaluation
                </span>
                <h4 className="font-bold text-base text-gray-900">{activeQuiz.title}</h4>
              </div>
              <button
                onClick={() => setActiveQuiz(null)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded"
              >
                <FaTimes />
              </button>
            </div>

            {quizScore !== null ? (
              <div className="text-center py-6 space-y-3">
                <div className="text-3xl font-extrabold text-gray-900">
                  {quizScore}%
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-900">
                    {quizScore >= 70 ? 'Assessment Passed' : 'Assessment Incomplete'}
                  </h4>
                  <p className="text-xs text-gray-600 mt-1">
                    {quizScore >= 70
                      ? 'The passing threshold of 70% has been achieved. Score recorded.'
                      : 'Score fell below the 70% threshold. Review the material and re-attempt.'}
                  </p>
                </div>
                <div className="pt-2 flex justify-center gap-2">
                  <button
                    onClick={() => setQuizScore(null)}
                    className="px-4 py-2 border border-gray-300 rounded text-xs font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Retake Quiz
                  </button>
                  <button
                    onClick={() => setActiveQuiz(null)}
                    className="px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded text-xs font-semibold text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {activeQuiz.questions.map((q, qIdx) => (
                  <div key={qIdx} className="space-y-2">
                    <p className="text-xs font-semibold text-gray-800">
                      {qIdx + 1}. {q.q}
                    </p>
                    <div className="space-y-1.5">
                      {q.opts.map((opt, optIdx) => (
                        <label
                          key={optIdx}
                          className={`flex items-center gap-2 p-2 rounded border text-xs cursor-pointer transition ${quizAnswers[qIdx] === optIdx
                            ? 'border-blue-700 bg-blue-50 text-blue-900 font-semibold'
                            : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                            }`}
                        >
                          <input
                            type="radio"
                            name={`quiz-q-${qIdx}`}
                            checked={quizAnswers[qIdx] === optIdx}
                            onChange={() => handleSelectQuizAnswer(qIdx, optIdx)}
                            className="text-blue-700"
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    {Object.keys(quizAnswers).length} of {activeQuiz.questions.length} answered
                  </span>
                  <button
                    onClick={handleSubmitQuiz}
                    disabled={Object.keys(quizAnswers).length < activeQuiz.questions.length}
                    className="px-4 py-2 bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white text-xs font-semibold rounded transition"
                  >
                    Submit Answers
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reschedule Practical Session Modal */}
      {rescheduleModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded max-w-md w-full p-6 shadow-lg border border-gray-300">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200 mb-4">
              <div>
                <h4 className="font-bold text-base text-gray-900">Reschedule Practical Session</h4>
                <p className="text-xs text-gray-500">Submit an alternate training time slot.</p>
              </div>
              <button
                onClick={() => setRescheduleModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded"
              >
                <FaTimes />
              </button>
            </div>

            {rescheduleSuccess ? (
              <div className="text-center py-6 space-y-2">
                <FaCheckCircle className="text-gray-700 text-3xl mx-auto" />
                <h4 className="text-base font-bold text-gray-900">Reschedule Request Submitted</h4>
                <p className="text-xs text-gray-600">
                  Your instructor Mr. David Mensah has been notified of the adjustment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRescheduleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Proposed Date</label>
                  <select
                    value={rescheduleData.date}
                    onChange={(e) => setRescheduleData({ ...rescheduleData, date: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:border-blue-700 focus:outline-none"
                  >
                    <option value="Friday, 24 October 2026">Friday, 24 October 2026</option>
                    <option value="Saturday, 25 October 2026">Saturday, 25 October 2026</option>
                    <option value="Tuesday, 28 October 2026">Tuesday, 28 October 2026</option>
                    <option value="Thursday, 30 October 2026">Thursday, 30 October 2026</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Time Slot</label>
                  <select
                    value={rescheduleData.time}
                    onChange={(e) => setRescheduleData({ ...rescheduleData, time: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:border-blue-700 focus:outline-none"
                  >
                    <option value="08:00 AM - 09:30 AM">08:00 AM - 09:30 AM</option>
                    <option value="10:00 AM - 11:30 AM">10:00 AM - 11:30 AM</option>
                    <option value="02:00 PM - 03:30 PM">02:00 PM - 03:30 PM</option>
                    <option value="04:00 PM - 05:30 PM">04:00 PM - 05:30 PM</option>
                  </select>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setRescheduleModalOpen(false)}
                    className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded font-medium hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded font-semibold"
                  >
                    Confirm Reschedule
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Ask Question Modal */}
      {askModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded max-w-md w-full p-6 shadow-lg border border-gray-300">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200 mb-4">
              <h4 className="font-bold text-base text-gray-900">Direct Instructor Inquiry</h4>
              <button
                onClick={() => setAskModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded"
              >
                <FaTimes />
              </button>
            </div>

            {askSuccess ? (
              <div className="text-center py-6 space-y-2">
                <FaCheckCircle className="text-gray-700 text-3xl mx-auto" />
                <h4 className="text-base font-bold text-gray-900">Inquiry Dispatched</h4>
                <p className="text-xs text-gray-600">
                  Your question has been routed to your instructor. A response will be provided to your registered number.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAskSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Inquiry / Question</label>
                  <textarea
                    rows={4}
                    required
                    value={askQuestionText}
                    onChange={(e) => setAskQuestionText(e.target.value)}
                    placeholder="Enter your query regarding curriculum material, road signs, or practical maneuvers..."
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between gap-2">
                  <a
                    href="https://wa.me/233243744631?text=Hello%20Rehotech%20Instructor,%20I%20have%20an%20academic%20question%20regarding%20my%20course."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded font-semibold inline-flex items-center gap-1.5"
                  >
                    <FaWhatsapp className="text-gray-600" /> WhatsApp Direct
                  </a>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded font-semibold"
                  >
                    Submit Query
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Official Certificate Modal (Professional Institutional Design) */}
      {certificateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded max-w-2xl w-full p-8 shadow-xl border border-gray-300 text-center space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold tracking-widest text-gray-500 uppercase">
                Rehotech Ghana Limited • Driving School & Licensing Division
              </span>
              <h2 className="text-2xl font-serif font-bold text-gray-900 uppercase">
                Certificate of Competence
              </h2>
              <p className="text-xs text-gray-500 font-serif italic">
                Official Certification of Driver Education Fulfillment
              </p>
            </div>

            <div className="py-3 border-y border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 font-serif">
                {currentStudent.fullName}
              </h3>
              <p className="text-xs text-gray-500 font-mono mt-0.5">
                Student ID: {currentStudent.studentId} • Identity Document: {currentStudent.idNumber || 'GHA-721839201-4'}
              </p>
            </div>

            <p className="text-xs text-gray-700 max-w-lg mx-auto leading-relaxed">
              Has completed the prescribed coursework in Ghana Highway Code regulations, certified medical visual examination, and practical hands-on certified vehicle operations in full compliance with the <strong>Driver and Vehicle Licensing Authority (DVLA)</strong> standards for <strong>CLASS B</strong> driver qualification.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 text-xs text-gray-600 text-left">
              <div>
                <span className="block font-bold text-gray-800">Mr. Stephen Otoo</span>
                <span className="text-[11px] text-gray-500">Chief Executive Officer, Rehotech Ghana Ltd</span>
              </div>
              <div className="text-right">
                <span className="block font-bold text-gray-800">Accredited DVLA Center</span>
                <span className="text-[11px] text-gray-500">Registration: DVLA-GH-RDS-049</span>
              </div>
            </div>

            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <FaFileDownload className="text-xs" /> Print / Save Document
              </button>
              <button
                onClick={() => setCertificateModalOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded text-xs font-medium text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
