import React from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { Link } from 'react-router-dom';
import {
  ADMIN_DASHBOARD_STATS,
  ADMIN_LIST_STUDENTS,
  ADMIN_UPDATE_STUDENT_PROGRESS,
} from '../../graphql/adminQueries';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { FaSync, FaArrowRight } from 'react-icons/fa';

export const AdminDashboard: React.FC = () => {
  const { admin } = useAdminAuth();

  const { data: statsData, loading: statsLoading, refetch: refetchStats } = useQuery(ADMIN_DASHBOARD_STATS);
  const { data: studentsData, loading: studentsLoading, refetch: refetchStudents } = useQuery(
    ADMIN_LIST_STUDENTS,
    {
      variables: { search: '' },
    }
  );

  const [updateProgress] = useMutation(ADMIN_UPDATE_STUDENT_PROGRESS);

  const stats = statsData?.adminDashboardStats;
  const recentStudents = (studentsData?.adminListStudents || []).slice(0, 5);

  const handleQuickAdvance = async (studentId: string, currentStage: number) => {
    if (currentStage >= 5) return;
    try {
      await updateProgress({
        variables: {
          studentId,
          stage: currentStage + 1,
        },
      });
      refetchStats();
      refetchStudents();
    } catch (err) {
      console.error(err);
    }
  };

  const stages = [
    { num: 1, title: 'Registration & Eye Test', count: stats?.stageBreakdown?.stage1 || 0 },
    { num: 2, title: 'Theory & Highway Code', count: stats?.stageBreakdown?.stage2 || 0 },
    { num: 3, title: 'Practical In-Car Training', count: stats?.stageBreakdown?.stage3 || 0 },
    { num: 4, title: 'Mock Road Evaluation', count: stats?.stageBreakdown?.stage4 || 0 },
    { num: 5, title: 'DVLA License Issued', count: stats?.stageBreakdown?.stage5 || 0 },
  ];

  return (
    <div className="space-y-6">
      {/* ── Page Header ── */}
      <div className="bg-white border border-gray-200 rounded p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
            Rehotech Operations Control
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Operations Dashboard
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Logged in as <strong>{admin?.name}</strong>. Summary of student registrations, DVLA licensing stages, and pending tasks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              refetchStats();
              refetchStudents();
            }}
            className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-xs font-medium transition inline-flex items-center gap-1.5"
          >
            <FaSync className={statsLoading ? 'animate-spin' : ''} /> Refresh Data
          </button>
          <Link
            to="/admin/students"
            className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-semibold transition inline-flex items-center gap-1.5"
          >
            Student Directory →
          </Link>
        </div>
      </div>

      {/* ── Metric Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded border border-gray-200">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Enrolled</div>
          <div className="text-2xl font-bold text-gray-900 mt-1">
            {statsLoading ? '...' : stats?.totalStudents ?? 0}
          </div>
          <div className="text-[11px] text-gray-500 mt-0.5">
            {stats?.activeStudents ?? 0} active in training
          </div>
        </div>

        <div className="bg-white p-4 rounded border border-gray-200">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Licensed Drivers</div>
          <div className="text-2xl font-bold text-gray-900 mt-1">
            {statsLoading ? '...' : stats?.completedStudents ?? 0}
          </div>
          <div className="text-[11px] text-gray-500 mt-0.5">
            Stage 5 DVLA Certified
          </div>
        </div>

        <div className="bg-white p-4 rounded border border-gray-200">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tuition Fees</div>
          <div className="text-2xl font-bold text-gray-900 mt-1">
            {statsLoading ? '...' : `${stats?.paidStudents ?? 0} Paid`}
          </div>
          <div className="text-[11px] text-gray-500 mt-0.5">
            {stats?.pendingPayments ?? 0} pending settlement
          </div>
        </div>

        <div className="bg-white p-4 rounded border border-gray-200">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Enquiries &amp; Leads</div>
          <div className="text-2xl font-bold text-gray-900 mt-1">
            {statsLoading ? '...' : stats?.openEnquiries ?? 0}
          </div>
          <Link
            to="/admin/enquiries"
            className="text-[11px] text-blue-700 hover:underline font-medium mt-0.5 inline-block"
          >
            View pending tickets →
          </Link>
        </div>
      </div>

      {/* ── 5-Stage DVLA Pipeline ── */}
      <div className="bg-white border border-gray-200 rounded p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-sm font-bold text-gray-900">
              DVLA 5-Stage Licensing Progression
            </h2>
            <p className="text-xs text-gray-500">
              Distribution of enrolled candidates across statutory training milestones.
            </p>
          </div>
          <Link
            to="/admin/students"
            className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
          >
            Open Full Roster <FaArrowRight className="text-[10px]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {stages.map((stg) => {
            const total = stats?.totalStudents || 1;
            const percent = Math.round((stg.count / total) * 100);

            return (
              <Link
                key={stg.num}
                to={`/admin/students?stage=${stg.num}`}
                className="p-3 bg-gray-50 border border-gray-200 rounded text-left hover:border-gray-300 transition"
              >
                <div className="text-[11px] text-gray-400 mb-1">Step 0{stg.num}</div>
                <div className="text-lg font-bold text-gray-900">{stg.count} <span className="text-xs font-normal text-gray-500">students</span></div>
                <div className="text-xs font-semibold text-gray-800 line-clamp-1 mt-0.5">
                  {stg.title}
                </div>
                <div className="mt-2 text-[10px] text-gray-500 font-medium">
                  {percent}% of candidate roster
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── Recent Student Registrations Table ── */}
      <div className="bg-white border border-gray-200 rounded">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-gray-900">
              Recent Registrations &amp; Stage Promotion
            </h2>
            <p className="text-xs text-gray-500">
              Instructors can promote a student's milestone directly or open their detailed file.
            </p>
          </div>
          <Link
            to="/admin/students"
            className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-xs font-medium transition"
          >
            View All ({stats?.totalStudents || 0})
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold">
                <th className="py-2.5 px-4">Student ID / Name</th>
                <th className="py-2.5 px-4">Course Enrolled</th>
                <th className="py-2.5 px-4">Current Stage</th>
                <th className="py-2.5 px-4">Theory Score / Mock</th>
                <th className="py-2.5 px-4">Payment</th>
                <th className="py-2.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-400">
                    No student registrations found.
                  </td>
                </tr>
              ) : (
                recentStudents.map((st: any) => (
                  <tr key={st.studentId} className="hover:bg-gray-50 transition">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-gray-900">{st.fullName}</div>
                      <div className="text-[11px] font-mono text-gray-500">{st.studentId}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-gray-800">{st.courseEnrolled}</div>
                      <div className="text-[11px] text-gray-400">{st.packageEnrolled}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-gray-100 text-gray-700 border border-gray-200">
                        Stage {st.completedStages} of 5
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-gray-700">
                        Theory: {st.theoryExamScore ? `${st.theoryExamScore}%` : 'Pending'}
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Mock: {st.mockTestStatus || 'Scheduled'}
                      </div>
                    </td>
                    <td className="py-3 px-4">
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
                    <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                      {st.completedStages < 5 ? (
                        <button
                          onClick={() => handleQuickAdvance(st.studentId, st.completedStages)}
                          className="px-2.5 py-1 bg-blue-700 hover:bg-blue-800 text-white rounded text-[11px] font-medium transition"
                          title="Advance to next stage"
                        >
                          Advance Stage
                        </button>
                      ) : (
                        <span className="text-[11px] text-gray-500 font-medium px-2 py-1 bg-gray-50 rounded border border-gray-200">
                          Completed
                        </span>
                      )}
                      <Link
                        to={`/admin/students?search=${st.studentId}`}
                        className="px-2.5 py-1 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-[11px] font-medium transition inline-flex items-center"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
