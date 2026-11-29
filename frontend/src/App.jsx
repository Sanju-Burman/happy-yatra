import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import NavigationService from '@/lib/navigationService';
import Navbar from '@/components/Navbar.jsx';
import Footer from '@/components/Footer.jsx';
import Landing from '@/pages/Landing.jsx';

const Login = React.lazy(() => import('@/pages/Login.jsx'));
const Signup = React.lazy(() => import('@/pages/Signup.jsx'));
const ForgotPassword = React.lazy(() => import('@/pages/ForgotPassword.jsx'));
const ResetPassword = React.lazy(() => import('@/pages/ResetPassword.jsx'));
const Survey = React.lazy(() => import('@/pages/Survey.jsx'));
const Recommendations = React.lazy(() => import('@/pages/Recommendations.jsx'));
const DestinationDetail = React.lazy(() => import('@/pages/DestinationDetail.jsx'));
const Profile = React.lazy(() => import('@/pages/Profile.jsx'));
const ThankYou = React.lazy(() => import('@/pages/ThankYou.jsx'));

const AdminDashboard = React.lazy(() => import('@/pages/admin/AdminDashboard'));
const AdminDestinations = React.lazy(() => import('@/pages/admin/AdminDestinations'));
const AdminUsers = React.lazy(() => import('@/pages/admin/AdminUsers'));
const AdminAnalytics = React.lazy(() => import('@/pages/admin/AdminAnalytics'));

const SplashScreen = () => (
  <div className="min-h-[60dvh] flex items-center justify-center bg-paper">
    <div className="text-center">
      <div className="w-8 h-8 border-2 border-ink border-t-transparent animate-spin mx-auto mb-4 keep-motion" />
      <p className="editorial-label text-ink-muted text-sm">Loading…</p>
    </div>
  </div>
);

const ProtectedRoute = ({ children }) => {
  const { authStatus } = useAuth();
  if (authStatus === 'loading') return <SplashScreen />;
  return authStatus === 'authenticated' ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { authStatus } = useAuth();
  if (authStatus === 'loading') return <SplashScreen />;
  return authStatus === 'unauthenticated' ? children : <Navigate to="/" replace />;
};

const AdminRoute = ({ children }) => {
  const { user, authStatus } = useAuth();
  if (authStatus === 'loading') return <SplashScreen />;
  if (authStatus === 'unauthenticated') return <Navigate to="/login" replace />;
  if (user?.role !== 'admin') return <Navigate to="/" replace />;
  return children;
};

const NavigationRegistrar = () => {
  const navigate = useNavigate();
  useEffect(() => {
    NavigationService.setNavigate(navigate);
  }, [navigate]);
  return null;
};

const AppRoutes = () => {
  const { user, logout } = useAuth();

  return (
    <>
      <NavigationRegistrar />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[var(--z-toast)] bg-ink text-paper px-4 py-2 editorial-label text-sm"
      >
        Skip to content
      </a>
      <Navbar user={user} onLogout={logout} />
      <main id="main" className="flex-1">
        <React.Suspense fallback={<SplashScreen />}>
          <Routes>
            <Route path="/" element={<Landing user={user} />} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
            <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
            <Route path="/reset-password" element={<PublicRoute><ResetPassword /></PublicRoute>} />
            <Route path="/survey" element={<ProtectedRoute><Survey /></ProtectedRoute>} />
            <Route path="/thank-you" element={<ProtectedRoute><ThankYou /></ProtectedRoute>} />
            <Route path="/recommendations" element={<ProtectedRoute><Recommendations /></ProtectedRoute>} />
            <Route path="/destination/:id" element={<ProtectedRoute><DestinationDetail /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>}>
              <Route index element={<AdminAnalytics />} />
              <Route path="destinations" element={<AdminDestinations />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="analytics" element={<AdminAnalytics />} />
            </Route>
          </Routes>
        </React.Suspense>
      </main>
      <Footer user={user} />
      <Toaster position="top-right" />
    </>
  );
};

function App() {
  return (
    <div className="App bg-paper text-ink-2 transition-colors duration-200">
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
