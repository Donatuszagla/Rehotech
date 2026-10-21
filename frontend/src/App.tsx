import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { apolloClient } from './graphql/client';
import { AdminAuthProvider } from './context/AdminAuthContext';

import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/shared/FloatingWhatsApp';

import { HubHome } from './pages/hub/HubHome';
import { AboutParent } from './pages/hub/AboutParent';
import { Businesses } from './pages/hub/Businesses';
import { NewsBlog } from './pages/hub/NewsBlog';
import { ContactParent } from './pages/hub/ContactParent';

import { DivisionHome } from './pages/drivingSchool/DivisionHome';
import { CoursesPage } from './pages/drivingSchool/CoursesPage';
import { PackagesPage } from './pages/drivingSchool/PackagesPage';
import { EnrollmentGuide } from './pages/drivingSchool/EnrollmentGuide';
import { FAQPage } from './pages/drivingSchool/FAQPage';
import { RegisterPage } from './pages/drivingSchool/RegisterPage';
import { StudentPortal } from './pages/drivingSchool/StudentPortal';

// Admin Portal Pages
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminStudents } from './pages/admin/AdminStudents';
import { AdminEnquiries } from './pages/admin/AdminEnquiries';
import { AdminContent } from './pages/admin/AdminContent';

// Scroll to top helper on route navigation
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const MainContent: React.FC = () => {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="enquiries" element={<AdminEnquiries />} />
          <Route path="content" element={<AdminContent />} />
        </Route>
        <Route path="/admin/*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Header />
      <main className="flex-grow">
        <Routes>
          {/* Parent Hub Corporate Routes */}
          <Route path="/" element={<HubHome />} />
          <Route path="/about" element={<AboutParent />} />
          <Route path="/businesses" element={<Businesses />} />
          <Route path="/news" element={<NewsBlog />} />
          <Route path="/contact" element={<ContactParent />} />

          {/* Division 1: Driving School Routes */}
          <Route path="/driving-school" element={<DivisionHome />} />
          <Route path="/driving-school/courses" element={<CoursesPage />} />
          <Route path="/driving-school/packages" element={<PackagesPage />} />
          <Route path="/driving-school/enrollment-guide" element={<EnrollmentGuide />} />
          <Route path="/driving-school/faq" element={<FAQPage />} />
          <Route path="/driving-school/register" element={<RegisterPage />} />
          <Route path="/driving-school/portal" element={<StudentPortal />} />

          {/* Fallback to Parent Home */}
          <Route path="*" element={<HubHome />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ApolloProvider client={apolloClient}>
      <AdminAuthProvider>
        <Router>
          <ScrollToTop />
          <MainContent />
        </Router>
      </AdminAuthProvider>
    </ApolloProvider>
  );
};

export default App;
