import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { ADMIN_LOGIN } from '../../graphql/adminQueries';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { FaLock, FaEnvelope, FaShieldAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

export const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAdminAuth();

  const [email, setEmail] = useState('admin@rehotech.com');
  const [password, setPassword] = useState('RehoAdmin2026!');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [adminLoginMutation, { loading }] = useMutation(ADMIN_LOGIN);

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    try {
      const response = await adminLoginMutation({
        variables: { email: email.trim(), password },
      });

      const data = response.data?.adminLogin;
      if (data?.success && data.token && data.admin) {
        login(data.token, data.admin);
        navigate('/admin/dashboard');
      } else {
        setErrorMessage(data?.message || 'Invalid credentials. Please verify your email and password.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err?.message || 'Connection error. Please ensure the backend service is running.');
    }
  };

  const handleQuickFill = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center py-12 px-4 sm:px-6 font-sans text-gray-800">
      <div className="max-w-md w-full mx-auto">
        {/* Institutional Branding */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-xs"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
              Rehotech Ghana Ltd
            </span>
            <span className="text-xs font-medium text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-200">
              Staff Portal
            </span>
          </div>

          <h1 className="text-2xl font-extrabold text-gray-900 mb-1 tracking-tight">
            Administrative Sign In
          </h1>
          <p className="text-xs text-gray-500 mb-6">
            Authorized staff portal for operations and instructors.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Staff Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaEnvelope className="text-xs" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@rehotech.com"
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaLock className="text-xs" />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            {errorMessage && (
              <div className="text-xs text-red-600 bg-red-50 p-2.5 rounded border border-red-200">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-sm transition"
            >
              {loading ? 'Verifying Credentials...' : 'Sign In'}
            </button>
          </form>

          {/* Clean Quick Credentials for Testing */}
          <div className="mt-6 pt-5 border-t border-gray-200 text-left">
            <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider block mb-2">
              Staff Testing Accounts:
            </span>
            <div className="grid grid-cols-3 gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => handleQuickFill('admin@rehotech.com', 'RehoAdmin2026!')}
                className="p-2 border border-gray-200 hover:bg-gray-50 rounded text-center transition"
              >
                <div className="font-semibold text-gray-800">Super Admin</div>
                <div className="text-[10px] text-gray-500">Full Access</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickFill('instructor@rehotech.com', 'Instructor2026!')}
                className="p-2 border border-gray-200 hover:bg-gray-50 rounded text-center transition"
              >
                <div className="font-semibold text-gray-800">Instructor</div>
                <div className="text-[10px] text-gray-500">David Mensah</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickFill('frontdesk@rehotech.com', 'Desk2026!')}
                className="p-2 border border-gray-200 hover:bg-gray-50 rounded text-center transition"
              >
                <div className="font-semibold text-gray-800">Front Desk</div>
                <div className="text-[10px] text-gray-500">Admissions</div>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-4 text-center text-xs text-gray-500">
          <Link to="/" className="text-gray-600 hover:text-blue-700 transition">
            ← Return to Rehotech Public Website
          </Link>
        </div>
      </div>
    </div>
  );
};
