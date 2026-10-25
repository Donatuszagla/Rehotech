import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAdminAuth } from '../../context/AdminAuthContext';
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaInbox,
  FaTags,
  FaSignOutAlt,
  FaExternalLinkAlt,
  FaBars,
  FaTimes,
  FaShieldAlt,
} from 'react-icons/fa';

export const AdminLayout: React.FC = () => {
  const { admin, isAuthenticated, isLoading, logout } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/admin/login', { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-gray-600">
        <span className="text-xs font-medium">Verifying Staff Authorization...</span>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const navLinks = [
    {
      to: '/admin/dashboard',
      label: 'Dashboard',
      icon: FaTachometerAlt,
    },
    {
      to: '/admin/students',
      label: 'Student Roster',
      icon: FaUserGraduate,
    },
    {
      to: '/admin/enquiries',
      label: 'Inquiries',
      icon: FaInbox,
    },
    {
      to: '/admin/content',
      label: 'Pricing & Courses',
      icon: FaTags,
    },
  ];

  const roleLabels: Record<string, string> = {
    SUPER_ADMIN: 'Super Admin',
    INSTRUCTOR: 'Instructor',
    FRONT_DESK: 'Admissions',
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans text-gray-800">
      {/* ── Sidebar ── */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-64 bg-white border-r border-gray-200 flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div>
          {/* Institutional Header */}
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-900 text-sm tracking-tight">
                  Rehotech Ghana Ltd
                </span>
                <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                  Staff
                </span>
              </div>
              <div className="text-[11px] text-gray-500">Driving School Operations</div>
            </div>

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden text-gray-400 hover:text-gray-700 p-1"
            >
              <FaTimes />
            </button>
          </div>

          {/* Logged in Staff Pill */}
          <div className="p-3 mx-3 my-3 bg-gray-50 rounded border border-gray-200 text-xs">
            <div className="font-semibold text-gray-900 truncate">{admin?.name}</div>
            <div className="text-[11px] text-gray-500 truncate">{admin?.email}</div>
            <div className="mt-1 pt-1 border-t border-gray-200 text-[10px] text-gray-600 font-medium">
              Role: <strong className="text-gray-800">{roleLabels[admin?.role || 'SUPER_ADMIN']}</strong>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-2 space-y-1">
            <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Management Modules
            </div>

            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded text-xs transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-800 font-bold border-l-2 border-blue-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium'
                  }`}
                >
                  <Icon className={`text-xs ${isActive ? 'text-blue-700' : 'text-gray-400'}`} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 border-t border-gray-200 space-y-1.5 text-xs">
          <Link
            to="/driving-school/portal"
            target="_blank"
            className="flex items-center justify-between px-2.5 py-1.5 rounded text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition text-[11px]"
          >
            <span>Open Student Portal</span>
            <FaExternalLinkAlt className="text-[9px] text-gray-400" />
          </Link>

          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-2.5 py-1.5 rounded text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition text-[11px]"
          >
            <span>Public Website</span>
            <FaExternalLinkAlt className="text-[9px] text-gray-400" />
          </Link>

          <button
            onClick={() => {
              logout();
              navigate('/admin/login');
            }}
            className="w-full mt-2 flex items-center justify-center gap-1.5 py-1.5 px-3 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-xs font-medium transition"
          >
            <FaSignOutAlt className="text-[11px] text-gray-500" /> Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main Work Area ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-1.5 text-gray-600 hover:text-gray-900 rounded border border-gray-300"
            >
              <FaBars className="text-xs" />
            </button>

            <div>
              <div className="text-xs font-bold text-gray-900 tracking-tight">
                Operations Console
              </div>
              <div className="text-[11px] text-gray-400">
                Admin Management
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded border border-gray-200 bg-white text-emerald-700 font-medium">
              ● Online
            </span>

            <div className="border-l border-gray-200 pl-3">
              <span className="font-semibold text-gray-800">{admin?.name}</span>
              <span className="text-gray-400 ml-1.5 font-normal">({roleLabels[admin?.role || 'SUPER_ADMIN']})</span>
            </div>
          </div>
        </header>

        {/* Dynamic Nested Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};
