import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import {
  ADMIN_LIST_STUDENTS,
  ADMIN_UPDATE_STUDENT_PROGRESS,
  ADMIN_UPDATE_LESSON,
  ADMIN_VERIFY_EYE_TEST,
} from '../../graphql/adminQueries';
import { ADMIN_GET_INSTITUTION_APPLICATIONS } from '../../graphql/queries';
import { CONFIRM_INSTITUTION_PAYMENT } from '../../graphql/mutations';
import {
  FaSearch,
  FaTimes,
  FaSync,
  FaBuilding,
  FaUserGraduate,
  FaCheckCircle,
  FaFileInvoiceDollar,
  FaFilePdf,
  FaEye,
  FaExternalLinkAlt,
  FaCheck,
  FaBan,
} from 'react-icons/fa';

export const AdminStudents: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialStage = searchParams.get('stage') ? parseInt(searchParams.get('stage') || '0', 10) : 0;

  const [search, setSearch] = useState(initialSearch);
  const [selectedStage, setSelectedStage] = useState<number>(initialStage);
  const [selectedPayment, setSelectedPayment] = useState<string>('');

  // ── Modal State ──
  const [activeModalStudent, setActiveModalStudent] = useState<any | null>(null);
  const [modalStage, setModalStage] = useState<number>(1);
  const [modalTheoryScore, setModalTheoryScore] = useState<number>(90);
  const [modalMockStatus, setModalMockStatus] = useState<string>('Passed (92%)');
  const [modalPaymentStatus, setModalPaymentStatus] = useState<string>('Paid');
  const [modalStatus, setModalStatus] = useState<string>('In Progress');
  const [modalEyeTestStatus, setModalEyeTestStatus] = useState<string>('Not Uploaded');
  const [modalEyeTestNotes, setModalEyeTestNotes] = useState<string>('');
  const [modalDvlaTestStatus, setModalDvlaTestStatus] = useState<string>('Scheduled');

  // Next Lesson fields
  const [modalLessonTitle, setModalLessonTitle] = useState('');
  const [modalLessonDate, setModalLessonDate] = useState('');
  const [modalLessonTime, setModalLessonTime] = useState('');
  const [modalLessonInstructor, setModalLessonInstructor] = useState('Mr. David Mensah');
  const [modalLessonType, setModalLessonType] = useState('Practical Wheel');
  const [modalLessonLocation, setModalLessonLocation] = useState('Accra Depot / East Legon bypass');

  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // ── Corporate State ──
  const [viewMode, setViewMode] = useState<'individual' | 'corporate'>('individual');
  const [corpSearch, setCorpSearch] = useState('');
  const [corpStatus, setCorpStatus] = useState('');
  const [expandedCorpId, setExpandedCorpId] = useState<string | null>(null);

  const { data, loading, refetch } = useQuery(ADMIN_LIST_STUDENTS, {
    variables: {
      search,
      stage: selectedStage > 0 ? selectedStage : null,
      paymentStatus: selectedPayment || null,
    },
    fetchPolicy: 'network-only',
  });

  const { data: corpData, loading: corpLoading, refetch: refetchCorp } = useQuery(
    ADMIN_GET_INSTITUTION_APPLICATIONS,
    {
      variables: {
        search: corpSearch || null,
        status: corpStatus || null,
      },
      fetchPolicy: 'network-only',
    }
  );

  const [updateStudentProgress, { loading: updatingProgress }] = useMutation(ADMIN_UPDATE_STUDENT_PROGRESS);
  const [updateLesson, { loading: updatingLesson }] = useMutation(ADMIN_UPDATE_LESSON);
  const [verifyEyeTest, { loading: verifyingEyeTest }] = useMutation(ADMIN_VERIFY_EYE_TEST);
  const [confirmInstitutionPayment, { loading: confirmingCorpPayment }] = useMutation(
    CONFIRM_INSTITUTION_PAYMENT
  );

  const handleConfirmCorpBankPayment = async (app: any) => {
    if (
      !window.confirm(
        `Confirm receipt of GH₵ ${app.totalAmountDue.toLocaleString()} via bank wire for ${app.companyName}? This will mark the application as Paid and activate all trainee slots.`
      )
    ) {
      return;
    }
    try {
      await confirmInstitutionPayment({
        variables: {
          applicationNumber: app.applicationNumber,
          referenceCode: `WIRE-${Date.now()}`,
          paystackRef: `BANK-WIRE-${Date.now()}`,
        },
      });
      refetchCorp();
      refetch();
    } catch (e: any) {
      alert('Error confirming bank payment: ' + (e?.message || 'Server error'));
    }
  };

  const students = data?.adminListStudents || [];
  const corpApplications = corpData?.adminListInstitutionApplications || [];

  const handleStageTab = (stageNum: number) => {
    setSelectedStage(stageNum);
    const newParams = new URLSearchParams(searchParams);
    if (stageNum > 0) newParams.set('stage', stageNum.toString());
    else newParams.delete('stage');
    setSearchParams(newParams);
  };

  const handleQuickStageClick = async (studentId: string, newStage: number) => {
    try {
      await updateStudentProgress({
        variables: {
          studentId,
          stage: newStage,
        },
      });
      refetch();
    } catch (err) {
      console.error('Failed to quick-update stage:', err);
    }
  };

  const openEditModal = (student: any) => {
    setActiveModalStudent(student);
    setModalStage(student.completedStages || 1);
    setModalTheoryScore(student.theoryExamScore ?? 85);
    setModalMockStatus(student.mockTestStatus || 'Scheduled');
    setModalPaymentStatus(student.paymentStatus || 'Pending');
    setModalStatus(student.status || 'In Progress');
    setModalEyeTestStatus(student.eyeTestStatus || 'Not Uploaded');
    setModalEyeTestNotes(student.eyeTestNotes || '');
    setModalDvlaTestStatus(student.dvlaTestStatus || 'Scheduled');

    if (student.nextLesson) {
      setModalLessonTitle(student.nextLesson.title || 'In-Car Practical Session');
      setModalLessonDate(student.nextLesson.date || 'Tomorrow, 10:00 AM');
      setModalLessonTime(student.nextLesson.time || '10:00 AM - 11:30 AM');
      setModalLessonInstructor(student.nextLesson.instructor || 'Mr. David Mensah');
      setModalLessonType(student.nextLesson.type || 'Practical Wheel');
      setModalLessonLocation(student.nextLesson.linkOrLocation || 'East Legon bypass training center');
    }
    setSaveSuccessMsg(null);
  };

  const handleApproveEyeTest = async () => {
    if (!activeModalStudent) return;
    try {
      await verifyEyeTest({
        variables: {
          studentId: activeModalStudent.studentId,
          status: 'Approved',
          notes: modalEyeTestNotes || 'Medical eye test certificate verified & cleared for DVLA permit processing.',
        },
      });
      setModalEyeTestStatus('Approved');
      setSaveSuccessMsg('Eye test certificate approved successfully.');
      refetch();
      setTimeout(() => setSaveSuccessMsg(null), 2500);
    } catch (err: any) {
      alert('Failed to approve eye test: ' + (err?.message || 'Server error'));
    }
  };

  const handleRejectEyeTest = async () => {
    if (!activeModalStudent) return;
    if (!modalEyeTestNotes.trim()) {
      alert('Please provide a reason or note for rejecting the eye test certificate (e.g. illegible doctor stamp or expired test).');
      return;
    }
    try {
      await verifyEyeTest({
        variables: {
          studentId: activeModalStudent.studentId,
          status: 'Rejected',
          notes: modalEyeTestNotes,
        },
      });
      setModalEyeTestStatus('Rejected');
      setSaveSuccessMsg('Eye test marked as rejected with corrective notes.');
      refetch();
      setTimeout(() => setSaveSuccessMsg(null), 2500);
    } catch (err: any) {
      alert('Failed to reject eye test: ' + (err?.message || 'Server error'));
    }
  };

  const handleModalSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalStudent) return;

    try {
      await updateStudentProgress({
        variables: {
          studentId: activeModalStudent.studentId,
          stage: modalStage,
          theoryExamScore: Number(modalTheoryScore),
          mockTestStatus: modalMockStatus,
          paymentStatus: modalPaymentStatus,
          status: modalStatus,
          eyeTestStatus: modalEyeTestStatus,
          dvlaTestStatus: modalDvlaTestStatus,
        },
      });

      await updateLesson({
        variables: {
          studentId: activeModalStudent.studentId,
          title: modalLessonTitle,
          date: modalLessonDate,
          time: modalLessonTime,
          instructor: modalLessonInstructor,
          type: modalLessonType,
          linkOrLocation: modalLessonLocation,
        },
      });

      setSaveSuccessMsg('Student record, milestone progress, and lesson schedule updated.');
      refetch();
      setTimeout(() => {
        setSaveSuccessMsg(null);
        setActiveModalStudent(null);
      }, 1000);
    } catch (err: any) {
      console.error(err);
      alert('Error updating record: ' + (err?.message || 'Server error'));
    }
  };

  return (
    <div className="space-y-5">
      {/* ── Page Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs"
      >
        <div>
          <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-wider block mb-1">
            Student Management
          </span>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Candidate Roster &amp; Progression
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Directory and stage tracking across the 6 DVLA licensing milestones.
          </p>
        </div>

        <button
          onClick={() => (viewMode === 'individual' ? refetch() : refetchCorp())}
          className="self-start sm:self-auto px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition inline-flex items-center gap-1.5"
        >
          <FaSync className={loading || corpLoading ? 'animate-spin' : ''} /> Refresh
        </button>
      </motion.div>

      {/* ── View Selector ── */}
      <div className="flex border-b border-gray-200 bg-white">
        <button
          onClick={() => setViewMode('individual')}
          className={`py-2 px-4 text-xs font-semibold border-b-2 transition flex items-center gap-2 ${
            viewMode === 'individual'
              ? 'border-blue-700 text-blue-900 bg-white'
              : 'border-transparent text-gray-400 hover:text-gray-700'
          }`}
        >
          <FaUserGraduate /> Candidates ({students.length})
        </button>
        <button
          onClick={() => setViewMode('corporate')}
          className={`py-2 px-4 text-xs font-semibold border-b-2 transition flex items-center gap-2 ${
            viewMode === 'corporate'
              ? 'border-blue-700 text-blue-900 bg-white'
              : 'border-transparent text-gray-400 hover:text-gray-700'
          }`}
        >
          <FaBuilding /> Corporate Accounts ({corpApplications.length})
        </button>
      </div>

      {viewMode === 'individual' ? (
        <>
          {/* ── Search & Filters Bar ── */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 space-y-3 shadow-2xs">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          {/* Search box */}
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidate name, ID, phone..."
              className="w-full pl-8 pr-3 py-1.5 border border-gray-300 rounded-lg text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-700"
            />
          </div>

          {/* Payment Status Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600 font-medium whitespace-nowrap">Payment:</span>
            <select
              value={selectedPayment}
              onChange={(e) => setSelectedPayment(e.target.value)}
              className="px-2.5 py-1.5 border border-gray-300 rounded text-xs text-gray-700 bg-white focus:outline-none focus:border-blue-700"
            >
              <option value="">All Payments</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        {/* Stage Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pt-2 border-t border-gray-100">
          <span className="text-[11px] font-semibold text-gray-500 mr-2 whitespace-nowrap">
            Stage Filter:
          </span>
          {[
            { num: 0, label: 'All Candidates' },
            { num: 1, label: 'Stage 1: Eye Test & Permit' },
            { num: 2, label: 'Stage 2: Theory & Code' },
            { num: 3, label: 'Stage 3: Practical Training' },
            { num: 4, label: 'Stage 4: Mock Road Exam' },
            { num: 5, label: 'Stage 5: Official DVLA Test' },
            { num: 6, label: 'Stage 6: Licensed & Certified' },
          ].map((tab) => (
            <button
              key={tab.num}
              onClick={() => handleStageTab(tab.num)}
              className={`px-2.5 py-1 rounded text-xs transition ${
                selectedStage === tab.num
                  ? 'bg-blue-700 text-white font-semibold'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Students Table ── */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-white border-b border-gray-200 text-gray-500 font-semibold uppercase text-[10px] tracking-wider">
                <th className="py-2.5 px-3">Student Details</th>
                <th className="py-2.5 px-3">Course / Package</th>
                <th className="py-2.5 px-3">DVLA Progression</th>
                <th className="py-2.5 px-3">Exam Records</th>
                <th className="py-2.5 px-3">Next Scheduled Lesson</th>
                <th className="py-2.5 px-3">Fees</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-gray-500">
                    Loading student records...
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-gray-400">
                    No student records found matching the current criteria.
                  </td>
                </tr>
              ) : (
                students.map((st: any) => (
                  <tr key={st.studentId} className="hover:bg-gray-50 transition">
                    {/* Student Info */}
                    <td className="py-3 px-3">
                      <div className="font-bold text-gray-900">{st.fullName}</div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-mono text-[11px] text-blue-700 font-semibold">{st.studentId}</span>
                        {st.companyName && (
                          <span className="text-[10px] font-semibold text-purple-800 bg-purple-50 px-1.5 py-0.2 rounded border border-purple-200">
                            🏢 {st.companyName}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-gray-500">{st.phone}</div>
                      {st.idNumber && (
                        <div className="text-[10px] text-gray-400 font-mono">
                          {st.idType || 'Ghana Card'}: {st.idNumber}
                        </div>
                      )}
                    </td>

                    {/* Program */}
                    <td className="py-3 px-3">
                      <div className="font-medium text-gray-800">{st.courseEnrolled}</div>
                      <div className="text-[11px] text-gray-500">{st.packageEnrolled}</div>
                      <div className="text-[10px] text-gray-400">Reg: {st.registrationDate}</div>
                    </td>

                    {/* Stage Buttons */}
                    <td className="py-3 px-3 min-w-[190px]">
                      <div className="text-[11px] text-gray-600 mb-1">
                        Current: <strong>Stage {st.completedStages}</strong> of 6
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5, 6].map((stg) => {
                          const isActive = st.completedStages === stg;
                          const isDone = st.completedStages > stg;
                          return (
                            <button
                              key={stg}
                              onClick={() => handleQuickStageClick(st.studentId, stg)}
                              title={`Set candidate to Stage ${stg}`}
                              className={`w-6 h-6 rounded text-xs font-semibold transition border ${
                                isActive
                                  ? 'bg-blue-700 text-white border-blue-700'
                                  : isDone
                                  ? 'bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200'
                                  : 'bg-white text-gray-400 border-gray-200 hover:bg-gray-50'
                              }`}
                            >
                              {stg}
                            </button>
                          );
                        })}
                      </div>
                    </td>

                    {/* Exam / Milestones */}
                    <td className="py-3 px-3">
                      <div>
                        Theory CBT: <strong>{st.theoryExamScore !== undefined && st.theoryExamScore !== null ? `${st.theoryExamScore}%` : 'Pending'}</strong>
                      </div>
                      <div className="text-[11px] text-gray-500 mt-0.5">
                        Mock: {st.mockTestStatus || 'Scheduled'}
                      </div>
                      <div className="mt-1 flex items-center gap-1 flex-wrap">
                        {/* Eye Test Status Badge */}
                        <span
                          className={`inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-semibold ${
                            st.eyeTestStatus === 'Approved'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : st.eyeTestStatus === 'Pending Verification'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : st.eyeTestStatus === 'Rejected'
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : 'bg-gray-100 text-gray-500 border border-gray-200'
                          }`}
                          title={st.eyeTestNotes ? `Eye Test Note: ${st.eyeTestNotes}` : 'Eye Test Status'}
                        >
                          👁️ {st.eyeTestStatus || 'Eye Test Pending'}
                        </span>

                        {st.completedStages >= 4 && (
                          <span
                            className={`inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-semibold ${
                              st.dvlaTestStatus === 'Passed'
                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                : 'bg-slate-100 text-slate-700 border border-slate-200'
                            }`}
                          >
                            DVLA: {st.dvlaTestStatus || 'Scheduled'}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Next Lesson */}
                    <td className="py-3 px-3 max-w-[200px]">
                      {st.nextLesson ? (
                        <div>
                          <div className="font-medium text-gray-800 truncate">{st.nextLesson.title}</div>
                          <div className="text-[11px] text-gray-500">{st.nextLesson.date} ({st.nextLesson.time})</div>
                          <div className="text-[11px] text-gray-600 truncate">{st.nextLesson.instructor}</div>
                        </div>
                      ) : (
                        <span className="text-gray-400">None scheduled</span>
                      )}
                    </td>

                    {/* Payment Status */}
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          st.paymentStatus === 'Paid'
                            ? 'bg-green-50 text-green-700 border border-green-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {st.paymentStatus || 'Pending'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => openEditModal(st)}
                        className="px-2.5 py-1 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-xs font-medium transition"
                      >
                        Edit / Schedule
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
        </>
      ) : (
        /* ── Corporate Applications View ── */
        <div className="space-y-4">
          {/* Corporate Search & Filter */}
          <div className="bg-white p-4 rounded border border-gray-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative flex-1 w-full">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
              <input
                type="text"
                value={corpSearch}
                onChange={(e) => setCorpSearch(e.target.value)}
                placeholder="Search by company name, coordinator, phone, or application #..."
                className="w-full pl-8 pr-3 py-1.5 border border-gray-300 rounded text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-700"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-gray-600 font-medium whitespace-nowrap">Status:</span>
              <select
                value={corpStatus}
                onChange={(e) => setCorpStatus(e.target.value)}
                className="px-2.5 py-1.5 border border-gray-300 rounded text-xs text-gray-700 bg-white"
              >
                <option value="">All Statuses</option>
                <option value="Paid">Paid</option>
                <option value="Invoiced">Invoiced (Awaiting Wire)</option>
                <option value="Pending">Pending</option>
              </select>

              <button
                onClick={() => refetchCorp()}
                className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-xs font-medium transition inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <FaSync className={corpLoading ? 'animate-spin' : ''} /> Refresh
              </button>
            </div>
          </div>

          {/* Corporate Table */}
          <div className="bg-white rounded border border-gray-200 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-100 text-gray-700 uppercase font-semibold text-[11px] border-b border-gray-200">
                  <tr>
                    <th className="py-2.5 px-3">Application Ref</th>
                    <th className="py-2.5 px-3">Company / Organization</th>
                    <th className="py-2.5 px-3">Liaison Contact</th>
                    <th className="py-2.5 px-3 text-center">Trainees</th>
                    <th className="py-2.5 px-3">Financials</th>
                    <th className="py-2.5 px-3">Payment Status</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {corpLoading ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-gray-400">
                        Loading corporate records...
                      </td>
                    </tr>
                  ) : corpApplications.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-gray-400">
                        No corporate applications found.
                      </td>
                    </tr>
                  ) : (
                    corpApplications.map((app: any) => {
                      const isExpanded = expandedCorpId === (app.id || app.applicationNumber);
                      return (
                        <React.Fragment key={app.id || app.applicationNumber}>
                          <tr className="hover:bg-gray-50 transition">
                            <td className="py-3 px-3 font-mono font-bold text-blue-700">
                              {app.applicationNumber}
                              <div className="text-[10px] text-gray-400 font-sans">{app.registrationDate}</div>
                            </td>

                            <td className="py-3 px-3">
                              <div className="font-bold text-gray-900 text-sm">{app.companyName}</div>
                              <div className="text-[11px] text-gray-500">{app.campus}</div>
                            </td>

                            <td className="py-3 px-3">
                              <div className="font-medium text-gray-800">{app.contactPerson}</div>
                              <div className="text-[11px] text-gray-500">{app.phone}</div>
                              <div className="text-[11px] text-gray-400">{app.email}</div>
                            </td>

                            <td className="py-3 px-3 text-center">
                              <button
                                onClick={() =>
                                  setExpandedCorpId(isExpanded ? null : app.id || app.applicationNumber)
                                }
                                className="inline-flex items-center gap-1 font-bold text-blue-800 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded border border-blue-200 transition text-xs"
                              >
                                {app.traineeCount} Personnel {isExpanded ? '▲' : '▼'}
                              </button>
                            </td>

                            <td className="py-3 px-3">
                              <div className="font-extrabold text-gray-900 font-mono">
                                GH₵ {Number(app.totalAmountDue || 0).toLocaleString()}
                              </div>
                              {app.discountPercentage > 0 && (
                                <div className="text-[10px] text-emerald-700 font-medium">
                                  {app.discountPercentage}% volume discount (Saved GH₵{' '}
                                  {Number(app.discountAmount || 0).toLocaleString()})
                                </div>
                              )}
                              <div className="text-[10px] text-gray-400 font-mono">
                                Gross: GH₵ {Number(app.subtotal || 0).toLocaleString()}
                              </div>
                            </td>

                            <td className="py-3 px-3">
                              <span
                                className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold border ${
                                  app.paymentStatus === 'Paid'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : app.paymentStatus === 'Invoiced'
                                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                                    : 'bg-gray-100 text-gray-700 border-gray-300'
                                }`}
                              >
                                {app.paymentStatus}
                              </span>
                              <div className="text-[10px] text-gray-400 mt-0.5">{app.paymentMethod}</div>
                            </td>

                            <td className="py-3 px-3 text-right">
                              {app.paymentStatus !== 'Paid' ? (
                                <button
                                  onClick={() => handleConfirmCorpBankPayment(app)}
                                  disabled={confirmingCorpPayment}
                                  className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold transition shadow-2xs inline-flex items-center gap-1"
                                >
                                  <FaCheckCircle className="text-[10px]" /> Confirm Bank Wire
                                </button>
                              ) : (
                                <span className="text-[11px] text-emerald-600 font-medium flex items-center justify-end gap-1">
                                  <FaCheckCircle /> Confirmed
                                </span>
                              )}
                            </td>
                          </tr>

                          {/* Expanded Trainee Schedule */}
                          {isExpanded && (
                            <tr className="bg-gray-50/80">
                              <td colSpan={7} className="p-4 border-t border-gray-200">
                                <div className="space-y-2">
                                  <span className="text-xs font-bold text-gray-800 uppercase tracking-wider block">
                                    Enrolled Trainee Roster for {app.companyName}:
                                  </span>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                                    {app.trainees?.map((tr: any, idx: number) => (
                                      <div
                                        key={idx}
                                        className="p-2.5 bg-white rounded border border-gray-200 shadow-2xs"
                                      >
                                        <div className="font-bold text-gray-900">{tr.fullName}</div>
                                        <div className="text-[11px] text-blue-700 font-medium">
                                          {tr.packageName}
                                        </div>
                                        {tr.drivingExperience && (
                                          <div className="text-[11px] text-gray-600">
                                            Experience: {tr.drivingExperience}
                                          </div>
                                        )}
                                        {tr.preferredTrainingType && (
                                          <div className="text-[11px] text-gray-600">
                                            Training: {tr.preferredTrainingType}
                                          </div>
                                        )}
                                        {tr.studentId && (
                                          <div className="text-[10px] text-gray-500 font-mono">
                                            Student ID: {tr.studentId}
                                          </div>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Student & Schedule Lesson Modal ── */}
      {activeModalStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 overflow-y-auto">
          <div className="bg-white rounded border border-gray-300 shadow-lg max-w-2xl w-full p-6 space-y-4 my-8 text-xs">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  Update Candidate: {activeModalStudent.fullName}
                </h3>
                <div className="text-xs text-gray-500 font-mono mt-0.5">
                  ID: {activeModalStudent.studentId} • Course: {activeModalStudent.courseEnrolled}
                </div>
              </div>

              <button
                onClick={() => setActiveModalStudent(null)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleModalSave} className="space-y-4">
              {/* Milestone Details */}
              <div className="border border-gray-200 rounded p-4 space-y-3 bg-gray-50/50">
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                  Milestone &amp; Academic Records (6 DVLA Stages)
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Current Stage (1 - 6)
                    </label>
                    <select
                      value={modalStage}
                      onChange={(e) => setModalStage(parseInt(e.target.value, 10))}
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs font-medium text-gray-800"
                    >
                      <option value={1}>Stage 1: Eye Test &amp; DVLA Learner Permit</option>
                      <option value={2}>Stage 2: Theory &amp; Ghana Highway Code</option>
                      <option value={3}>Stage 3: Practical In-Car Training</option>
                      <option value={4}>Stage 4: Internal Mock Road Exam</option>
                      <option value={5}>Stage 5: Official DVLA Driving Test</option>
                      <option value={6}>Stage 6: Driver&apos;s License Issued &amp; Certification</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Official DVLA Test Status (Stage 5)
                    </label>
                    <select
                      value={modalDvlaTestStatus}
                      onChange={(e) => setModalDvlaTestStatus(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="Passed">Passed (Cleared for License)</option>
                      <option value="Escort Confirmed">Escort &amp; Vehicle Confirmed</option>
                      <option value="Pending Clearance">Pending Clearance</option>
                      <option value="Retest Required">Retest Required</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Theory Exam Score (%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={modalTheoryScore}
                      onChange={(e) => setModalTheoryScore(parseInt(e.target.value, 10) || 0)}
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Internal Mock Road Test (Stage 4)
                    </label>
                    <select
                      value={modalMockStatus}
                      onChange={(e) => setModalMockStatus(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="Passed (92%)">Passed (92%)</option>
                      <option value="Passed (96%)">Passed (96%)</option>
                      <option value="Passed (98%)">Passed (98%)</option>
                      <option value="Needs Retest">Needs Retest</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Tuition Settlement
                    </label>
                    <select
                      value={modalPaymentStatus}
                      onChange={(e) => setModalPaymentStatus(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                    >
                      <option value="Paid">Confirmed Paid</option>
                      <option value="Pending">Pending Payment</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Enrollment Status
                    </label>
                    <select
                      value={modalStatus}
                      onChange={(e) => setModalStatus(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                    >
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="Suspended">Suspended</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Eye Test Certificate Verification Card */}
              <div className="border border-blue-200 bg-blue-50/40 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                      1
                    </span>
                    <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                      Stage 1: Medical Eye Test Verification
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                      modalEyeTestStatus === 'Approved'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : modalEyeTestStatus === 'Pending Verification'
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : modalEyeTestStatus === 'Rejected'
                        ? 'bg-rose-100 text-rose-800 border border-rose-300'
                        : 'bg-gray-100 text-gray-700 border border-gray-300'
                    }`}
                  >
                    Status: {modalEyeTestStatus}
                  </span>
                </div>

                <p className="text-[11px] text-gray-600 leading-relaxed">
                  Applicants undergo their eye examination independently at an accredited clinic or eye center, then upload the medical certificate in Stage 1 of their student portal. Admin reviews and approves the report before DVLA learner permit processing.
                </p>

                {activeModalStudent.eyeTestUrl ? (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-3 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-base">
                        <FaFilePdf />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-xs">
                          Uploaded Eye Test Slip
                        </div>
                        <div className="text-[11px] text-gray-500">
                          Uploaded on: {activeModalStudent.eyeTestDate || 'Recently'}
                        </div>
                      </div>
                    </div>
                    <a
                      href={activeModalStudent.eyeTestUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition"
                    >
                      <FaExternalLinkAlt className="text-[10px]" /> View Slip Document
                    </a>
                  </div>
                ) : (
                  <div className="p-3 bg-amber-50/80 rounded-lg border border-amber-200 text-amber-800 text-[11px]">
                    No certificate uploaded yet in portal. If the candidate submitted a physical slip at the office, you can approve it below.
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="block text-gray-700 font-semibold text-[11px]">
                    Verification Notes / Optometrist Observations:
                  </label>
                  <input
                    type="text"
                    value={modalEyeTestNotes}
                    onChange={(e) => setModalEyeTestNotes(e.target.value)}
                    placeholder="e.g. Certified 20/20 with corrective lenses. DVLA permit endorsed."
                    className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                  />
                </div>

                {/* Quick Action Buttons for Eye Test */}
                <div className="flex items-center gap-2 pt-1 flex-wrap">
                  <button
                    type="button"
                    onClick={handleApproveEyeTest}
                    disabled={verifyingEyeTest}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition shadow-2xs"
                  >
                    <FaCheck /> {verifyingEyeTest ? 'Verifying...' : 'Approve Eye Test'}
                  </button>
                  <button
                    type="button"
                    onClick={handleRejectEyeTest}
                    disabled={verifyingEyeTest}
                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition shadow-2xs"
                  >
                    <FaBan /> Reject (Requires Correction)
                  </button>
                  <select
                    value={modalEyeTestStatus}
                    onChange={(e) => setModalEyeTestStatus(e.target.value)}
                    className="ml-auto p-1.5 border border-gray-300 rounded bg-white text-xs text-gray-700"
                  >
                    <option value="Not Uploaded">Not Uploaded</option>
                    <option value="Pending Verification">Pending Verification</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>

              {/* Lesson Schedule */}
              <div className="border border-gray-200 rounded p-4 space-y-3 bg-gray-50/50">
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                  Next Scheduled Practical Lesson
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Lesson Title
                    </label>
                    <input
                      type="text"
                      required
                      value={modalLessonTitle}
                      onChange={(e) => setModalLessonTitle(e.target.value)}
                      placeholder="e.g. Session 3.5: 3-Point Turn & Bay Parking"
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Instructor
                    </label>
                    <input
                      type="text"
                      required
                      value={modalLessonInstructor}
                      onChange={(e) => setModalLessonInstructor(e.target.value)}
                      placeholder="e.g. Mr. David Mensah"
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Date
                    </label>
                    <input
                      type="text"
                      required
                      value={modalLessonDate}
                      onChange={(e) => setModalLessonDate(e.target.value)}
                      placeholder="e.g. Thursday, 23 Oct 2026"
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Time Slot
                    </label>
                    <input
                      type="text"
                      required
                      value={modalLessonTime}
                      onChange={(e) => setModalLessonTime(e.target.value)}
                      placeholder="e.g. 10:00 AM - 11:30 AM"
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                      Type
                    </label>
                    <select
                      value={modalLessonType}
                      onChange={(e) => setModalLessonType(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                    >
                      <option value="Practical Wheel">Practical Wheel</option>
                      <option value="Theory Classroom">Theory Classroom</option>
                      <option value="Mock Evaluation">Mock Road Test</option>
                      <option value="DVLA Test Day">DVLA Official Exam</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    Location / Route
                  </label>
                  <input
                    type="text"
                    required
                    value={modalLessonLocation}
                    onChange={(e) => setModalLessonLocation(e.target.value)}
                    placeholder="e.g. Rehotech East Legon Maneuver Facility"
                    className="w-full p-2 border border-gray-300 rounded bg-white text-xs"
                  />
                </div>
              </div>

              {saveSuccessMsg && (
                <div className="p-2.5 bg-green-50 border border-green-200 text-green-700 rounded text-xs">
                  {saveSuccessMsg}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setActiveModalStudent(null)}
                  className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updatingProgress || updatingLesson}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-semibold"
                >
                  {updatingProgress || updatingLesson ? 'Saving...' : 'Save & Publish to Portal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
