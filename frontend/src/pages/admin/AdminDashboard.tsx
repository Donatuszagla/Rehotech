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
import { motion } from 'framer-motion';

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
    { num: 1, title: 'Permit & Clearance', count: stats?.stageBreakdown?.stage1 || 0 },
    { num: 2, title: 'Theory & Code', count: stats?.stageBreakdown?.stage2 || 0 },
    { num: 3, title: 'Practical Sessions', count: stats?.stageBreakdown?.stage3 || 0 },
    { num: 4, title: 'Mock Road Exam', count: stats?.stageBreakdown?.stage4 || 0 },
    { num: 5, title: 'Official DVLA Test', count: stats?.stageBreakdown?.stage5 || 0 },
    { num: 6, title: 'License Issued', count: stats?.stageBreakdown?.stage6 || 0 },
  ];

  return (
    <div className="space-y-6">
      {/* ── Page Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs"
      >
        <div>
          <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-wider block mb-1">
            Operations Console
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time candidate metrics and licensing milestones.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              refetchStats();
              refetchStudents();
            }}
            className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition inline-flex items-center gap-1.5"
          >
            <FaSync className={statsLoading ? 'animate-spin' : ''} /> Refresh
          </button>
          <Link
            to="/admin/students"
            className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-semibold transition inline-flex items-center gap-1.5 shadow-2xs"
          >
            Candidate Roster →
          </Link>
        </div>
      </motion.div>

      {/* ── Metric Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Enrolled', value: stats?.totalStudents ?? 0, sub: `${stats?.activeStudents ?? 0} active in training` },
          { label: 'Licensed Drivers', value: stats?.completedStudents ?? 0, sub: 'Stage 5 DVLA Certified' },
          { label: 'Tuition Fees', value: `${stats?.paidStudents ?? 0} Paid`, sub: `${stats?.pendingPayments ?? 0} pending settlement` },
          { label: 'Open Inquiries', value: stats?.openEnquiries ?? 0, sub: 'Pending tickets', isLink: true },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.06 }}
            whileHover={{ y: -3 }}
            className="bg-white p-4 rounded-xl border border-gray-200 hover:border-blue-700 transition shadow-2xs"
          >
            <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">{m.label}</div>
            <div className="text-2xl font-bold text-gray-900 mt-1">
              {statsLoading ? '...' : m.value}
            </div>
            {m.isLink ? (
              <Link to="/admin/enquiries" className="text-[11px] text-blue-700 hover:underline font-medium mt-0.5 inline-block">
                {m.sub} →
              </Link>
            ) : (
              <div className="text-[11px] text-gray-400 mt-0.5">{m.sub}</div>
            )}
          </motion.div>
        ))}
      </div>

      {/* ── 5-Stage DVLA Pipeline ── */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-sm font-bold text-gray-900">
              6-Stage Candidate Progression
            </h2>
            <p className="text-xs text-gray-500">
              Candidate distribution across the 6 DVLA training milestones.
            </p>
          </div>
          <Link
            to="/admin/students"
            className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
          >
            Open Full Roster <FaArrowRight className="text-[10px]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {stages.map((stg) => {
            const total = stats?.totalStudents || 1;
            const percent = Math.round((stg.count / total) * 100);

            return (
              <Link
                key={stg.num}
                to={`/admin/students?stage=${stg.num}`}
                className="p-3 bg-white border border-gray-200 rounded-xl text-left hover:border-blue-700 hover:shadow-2xs transition group"
              >
                <div className="text-[10px] text-gray-400 mb-0.5">Stage 0{stg.num}</div>
                <div className="text-lg font-extrabold text-gray-900 group-hover:text-blue-700 transition-colors">
                  {stg.count} <span className="text-xs font-normal text-gray-400">candidates</span>
                </div>
                <div className="text-xs font-semibold text-gray-800 line-clamp-1 mt-0.5">
                  {stg.title}
                </div>
                <div className="mt-2 text-[10px] text-gray-400">
                  {percent}% of roster
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── Recent Student Registrations Table ── */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-gray-900">
              Recent Registrations
            </h2>
            <p className="text-xs text-gray-500">
              Candidate status and quick milestone promotion.
            </p>
          </div>
          <Link
            to="/admin/students"
            className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition"
          >
            View All ({stats?.totalStudents || 0})
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-white border-b border-gray-200 text-gray-500 font-semibold uppercase text-[10px] tracking-wider">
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
                        Stage {st.completedStages} of 6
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
                      {st.completedStages < 6 ? (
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
