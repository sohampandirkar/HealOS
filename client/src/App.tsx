import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Layout } from './components/layout/Layout';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { DoctorDashboard } from './pages/dashboard/DoctorDashboard';
import { DoctorProfilePage } from './pages/doctor/DoctorProfilePage';
import { AppointmentsPage } from './pages/doctor/AppointmentsPage';
import { PatientsPage } from './pages/doctor/PatientsPage';
import { SessionsPage } from './pages/doctor/SessionsPage';
import { AnalyticsPage } from './pages/doctor/AnalyticsPage';
import { SettingsPage } from './pages/doctor/SettingsPage';
import { useAuth } from './contexts/AuthContext';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
          <span className="text-gray-600 font-inter">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Role-based Route Component
const RoleRoute: React.FC<{ 
  children: React.ReactNode; 
  allowedRoles: string[];
  fallbackPath: string;
}> = ({ children, allowedRoles, fallbackPath }) => {
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to={fallbackPath} replace />;
  }

  return <>{children}</>;
};

// Main App Component
const AppContent: React.FC = () => {
  const { user } = useAuth();

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={
          user ? <Navigate to="/dashboard" replace /> : <LoginPage />
        } />
        <Route path="/register" element={
          user ? <Navigate to="/dashboard" replace /> : <RegisterPage />
        } />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={['doctor', 'patient', 'admin']} fallbackPath="/login">
              <Layout>
                <DoctorDashboard />
              </Layout>
            </RoleRoute>
          </ProtectedRoute>
        } />

        {/* Doctor Routes */}
        <Route path="/doctor/*" element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={['doctor']} fallbackPath="/dashboard">
              <Layout>
                <Routes>
                  <Route path="dashboard" element={<DoctorDashboard />} />
                  <Route path="appointments" element={<AppointmentsPage />} />
                  <Route path="profile" element={<DoctorProfilePage />} />
                  <Route path="patients" element={<PatientsPage />} />
                  <Route path="sessions" element={<SessionsPage />} />
                  <Route path="analytics" element={<AnalyticsPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                </Routes>
              </Layout>
            </RoleRoute>
          </ProtectedRoute>
        } />

        {/* Patient Routes */}
        <Route path="/patient/*" element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={['patient']} fallbackPath="/dashboard">
              <Layout>
                <Routes>
                  <Route path="dashboard" element={<div className="p-6"><h1>Patient Dashboard</h1></div>} />
                  <Route path="book" element={<div className="p-6"><h1>Book Appointment</h1></div>} />
                  <Route path="appointments" element={<div className="p-6"><h1>My Appointments</h1></div>} />
                  <Route path="records" element={<div className="p-6"><h1>Medical Records</h1></div>} />
                  <Route path="profile" element={<div className="p-6"><h1>Profile</h1></div>} />
                </Routes>
              </Layout>
            </RoleRoute>
          </ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin/*" element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={['admin']} fallbackPath="/dashboard">
              <Layout>
                <Routes>
                  <Route path="dashboard" element={<div className="p-6"><h1>Admin Dashboard</h1></div>} />
                  <Route path="doctors" element={<div className="p-6"><h1>Manage Doctors</h1></div>} />
                  <Route path="patients" element={<div className="p-6"><h1>Manage Patients</h1></div>} />
                  <Route path="analytics" element={<div className="p-6"><h1>Analytics</h1></div>} />
                  <Route path="settings" element={<div className="p-6"><h1>Settings</h1></div>} />
                </Routes>
              </Layout>
            </RoleRoute>
          </ProtectedRoute>
        } />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;
