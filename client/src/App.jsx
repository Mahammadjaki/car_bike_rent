import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, AdminRoute, GuestRoute } from './components/guards/RouteGuards';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { PageLoader } from './components/ui/Spinner';

// Public pages
const HomePage = lazy(() => import('./pages/HomePage'));
const VehiclesPage = lazy(() => import('./pages/VehiclesPage'));
const VehicleDetailPage = lazy(() => import('./pages/VehicleDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ForgotPasswordPage = lazy(() =>
  import('./pages/PasswordPages').then((m) => ({ default: m.ForgotPasswordPage }))
);
const ResetPasswordPage = lazy(() =>
  import('./pages/PasswordPages').then((m) => ({ default: m.ResetPasswordPage }))
);

// User dashboard
const UserDashboardLayout = lazy(() => import('./pages/user/UserDashboardLayout'));
const UserOverview = lazy(() => import('./pages/user/UserOverview'));
const UserBookings = lazy(() => import('./pages/user/UserBookings'));
const UserNotifications = lazy(() => import('./pages/user/UserNotifications'));
const UserChat = lazy(() => import('./pages/user/UserChat'));
const UserFeedback = lazy(() => import('./pages/user/UserFeedback'));
const UserProfile = lazy(() => import('./pages/user/UserProfile'));
const ChangePassword = lazy(() => import('./pages/user/ChangePassword'));

// Admin
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminVehicles = lazy(() => import('./pages/admin/AdminVehicles'));
const AdminBookings = lazy(() => import('./pages/admin/AdminBookings'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminNotifications = lazy(() => import('./pages/admin/AdminNotifications'));
const AdminChat = lazy(() => import('./pages/admin/AdminChat'));
const AdminFeedback = lazy(() => import('./pages/admin/AdminFeedback'));
const AdminContacts = lazy(() => import('./pages/admin/AdminContacts'));

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#1e293b', color: '#f1f5f9', border: '1px solid #334155' },
            success: { iconTheme: { primary: '#f97316', secondary: '#fff' } },
          }}
        />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public */}
            <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
            <Route path="/vehicles" element={<PublicLayout><VehiclesPage /></PublicLayout>} />
            <Route path="/vehicles/:id" element={<PublicLayout><VehicleDetailPage /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />

            {/* Auth */}
            <Route path="/login" element={<GuestRoute><PublicLayout><LoginPage /></PublicLayout></GuestRoute>} />
            <Route path="/register" element={<GuestRoute><PublicLayout><RegisterPage /></PublicLayout></GuestRoute>} />
            <Route path="/forgot-password" element={<PublicLayout><ForgotPasswordPage /></PublicLayout>} />
            <Route path="/reset-password/:token" element={<PublicLayout><ResetPasswordPage /></PublicLayout>} />

            {/* User Dashboard */}
            <Route path="/dashboard" element={<ProtectedRoute><UserDashboardLayout /></ProtectedRoute>}>
              <Route index element={<UserOverview />} />
              <Route path="bookings" element={<UserBookings />} />
              <Route path="notifications" element={<UserNotifications />} />
              <Route path="chat" element={<UserChat />} />
              <Route path="feedback" element={<UserFeedback />} />
              <Route path="profile" element={<UserProfile />} />
              <Route path="change-password" element={<ChangePassword />} />
            </Route>

            {/* Admin */}
            <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="vehicles" element={<AdminVehicles />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="notifications" element={<AdminNotifications />} />
              <Route path="chat" element={<AdminChat />} />
              <Route path="feedback" element={<AdminFeedback />} />
              <Route path="contacts" element={<AdminContacts />} />
            </Route>
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}
