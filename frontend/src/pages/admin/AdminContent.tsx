import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import {
  ADMIN_GET_COURSES_PACKAGES,
  ADMIN_UPDATE_COURSE_PRICE,
  ADMIN_UPDATE_PACKAGE_PRICE,
} from '../../graphql/adminQueries';
import {
  FaEdit,
  FaSync,
  FaTimes,
} from 'react-icons/fa';
import { motion } from 'framer-motion';

export const AdminContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'courses' | 'packages' | 'faqs'>('courses');

  // Edit Course Modal state
  const [editingCourse, setEditingCourse] = useState<any | null>(null);
  const [coursePrice, setCoursePrice] = useState<number>(0);

  // Edit Package Modal state
  const [editingPackage, setEditingPackage] = useState<any | null>(null);
  const [packagePrice, setPackagePrice] = useState<number>(0);

  const [notification, setNotification] = useState<string | null>(null);

  const { data, loading, refetch } = useQuery(ADMIN_GET_COURSES_PACKAGES, {
    fetchPolicy: 'network-only',
  });

  const [updateCoursePrice, { loading: updatingCourse }] = useMutation(ADMIN_UPDATE_COURSE_PRICE);
  const [updatePackagePrice, { loading: updatingPackage }] = useMutation(ADMIN_UPDATE_PACKAGE_PRICE);

  const courses = data?.courses || [];
  const packages = data?.packages || [];
  const faqs = data?.faqs || [];

  const handleSaveCoursePrice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourse) return;
    try {
      await updateCoursePrice({
        variables: {
          courseId: editingCourse.id,
          price: Number(coursePrice),
        },
      });
      setNotification(`Course "${editingCourse.title}" price updated to GHS ${coursePrice.toLocaleString()}.`);
      setEditingCourse(null);
      refetch();
      setTimeout(() => setNotification(null), 2500);
    } catch (err: any) {
      alert('Error updating course: ' + (err?.message || 'Server error'));
    }
  };

  const handleSavePackagePrice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPackage) return;
    try {
      await updatePackagePrice({
        variables: {
          packageId: editingPackage.id,
          price: Number(packagePrice),
        },
      });
      setNotification(`Package "${editingPackage.name}" price updated to GHS ${packagePrice.toLocaleString()}.`);
      setEditingPackage(null);
      refetch();
      setTimeout(() => setNotification(null), 2500);
    } catch (err: any) {
      alert('Error updating package: ' + (err?.message || 'Server error'));
    }
  };

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs"
      >
        <div>
          <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-wider block mb-1">
            Catalog Manager
          </span>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Pricing &amp; Course Catalog
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage published tuition fees and package rates.
          </p>
        </div>

        <button
          onClick={() => refetch()}
          className="self-start sm:self-auto px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition inline-flex items-center gap-1.5"
        >
          <FaSync className={loading ? 'animate-spin' : ''} /> Refresh Catalog
        </button>
      </motion.div>

      {notification && (
        <div className="p-2.5 bg-green-50 border border-green-200 text-green-700 rounded text-xs font-medium">
          {notification}
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
        <button
          onClick={() => setActiveTab('courses')}
          className={`px-3 py-1.5 rounded text-xs font-semibold transition ${
            activeTab === 'courses'
              ? 'bg-blue-700 text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          Courses ({courses.length})
        </button>

        <button
          onClick={() => setActiveTab('packages')}
          className={`px-3 py-1.5 rounded text-xs font-semibold transition ${
            activeTab === 'packages'
              ? 'bg-blue-700 text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          Package Tiers ({packages.length})
        </button>

        <button
          onClick={() => setActiveTab('faqs')}
          className={`px-3 py-1.5 rounded text-xs font-semibold transition ${
            activeTab === 'faqs'
              ? 'bg-blue-700 text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          FAQs Knowledge Base ({faqs.length})
        </button>
      </div>

      {/* ── Courses Tab ── */}
      {activeTab === 'courses' && (
        <div className="bg-white rounded border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold">
                <th className="py-2.5 px-3">Code</th>
                <th className="py-2.5 px-3">Course Title</th>
                <th className="py-2.5 px-3">Hours (Theory / Practical)</th>
                <th className="py-2.5 px-3">Current Fee (GHS)</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {courses.map((course: any) => (
                <tr key={course.id} className="hover:bg-gray-50">
                  <td className="py-3 px-3 font-mono text-gray-500 font-semibold">{course.code}</td>
                  <td className="py-3 px-3">
                    <div className="font-semibold text-gray-900">{course.title}</div>
                    <div className="text-[11px] text-gray-500">{course.summary}</div>
                  </td>
                  <td className="py-3 px-3 text-gray-700">
                    {course.theoryHours} / {course.practicalHours}
                  </td>
                  <td className="py-3 px-3 font-bold text-gray-900">
                    GHS {course.price ? Number(course.price).toLocaleString() : 'N/A'}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => {
                        setEditingCourse(course);
                        setCoursePrice(course.price || 0);
                      }}
                      className="px-2.5 py-1 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-xs font-medium inline-flex items-center gap-1"
                    >
                      <FaEdit className="text-[10px]" /> Edit Price
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Packages Tab ── */}
      {activeTab === 'packages' && (
        <div className="bg-white rounded border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold">
                <th className="py-2.5 px-3">Package Tier</th>
                <th className="py-2.5 px-3">Duration &amp; Recommendation</th>
                <th className="py-2.5 px-3">Package Fee (GHS)</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {packages.map((pkg: any) => (
                <tr key={pkg.id} className="hover:bg-gray-50">
                  <td className="py-3 px-3">
                    <div className="font-bold text-gray-900">{pkg.name}</div>
                    <div className="text-[11px] text-gray-500">{pkg.description}</div>
                  </td>
                  <td className="py-3 px-3 text-gray-700">
                    <div>Duration: {pkg.period}</div>
                    <div className="text-[11px] text-gray-500">For: {pkg.recommendedFor}</div>
                  </td>
                  <td className="py-3 px-3 font-bold text-gray-900">
                    GHS {Number(pkg.price).toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => {
                        setEditingPackage(pkg);
                        setPackagePrice(pkg.price || 0);
                      }}
                      className="px-2.5 py-1 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-xs font-medium inline-flex items-center gap-1"
                    >
                      <FaEdit className="text-[10px]" /> Edit Price
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── FAQs Tab ── */}
      {activeTab === 'faqs' && (
        <div className="bg-white rounded border border-gray-200 p-4 space-y-3">
          <div className="text-xs font-bold text-gray-700 uppercase tracking-wider">
            Frequently Asked Questions Knowledge Base
          </div>
          <div className="divide-y divide-gray-100">
            {faqs.map((faq: any) => (
              <div key={faq.id} className="py-2.5 space-y-0.5 text-xs">
                <div className="font-semibold text-gray-900">{faq.question}</div>
                <div className="text-gray-600 leading-relaxed">{faq.answer}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Edit Course Price Modal ── */}
      {editingCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded border border-gray-300 shadow-lg max-w-md w-full p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <h3 className="font-bold text-base text-gray-900">
                Update Course Fee: {editingCourse.title}
              </h3>
              <button onClick={() => setEditingCourse(null)} className="text-gray-400 p-1">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSaveCoursePrice} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Tuition Fee in Ghana Cedis (GHS)
                </label>
                <input
                  type="number"
                  required
                  min={100}
                  step={50}
                  value={coursePrice}
                  onChange={(e) => setCoursePrice(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 rounded text-sm font-semibold text-gray-900"
                />
                <span className="text-[11px] text-gray-400 mt-1 block">
                  Updates price on public course pages and student registration forms.
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setEditingCourse(null)}
                  className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updatingCourse}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded font-semibold"
                >
                  {updatingCourse ? 'Saving...' : 'Update Fee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Edit Package Price Modal ── */}
      {editingPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded border border-gray-300 shadow-lg max-w-md w-full p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <h3 className="font-bold text-base text-gray-900">
                Update Package Fee: {editingPackage.name}
              </h3>
              <button onClick={() => setEditingPackage(null)} className="text-gray-400 p-1">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSavePackagePrice} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Package Fee in Ghana Cedis (GHS)
                </label>
                <input
                  type="number"
                  required
                  min={100}
                  step={50}
                  value={packagePrice}
                  onChange={(e) => setPackagePrice(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 rounded text-sm font-semibold text-gray-900"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setEditingPackage(null)}
                  className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updatingPackage}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded font-semibold"
                >
                  {updatingPackage ? 'Saving...' : 'Update Fee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
