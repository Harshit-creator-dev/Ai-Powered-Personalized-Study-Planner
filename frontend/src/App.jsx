import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { MainLayout } from './layouts/MainLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LandingPage } from './pages/LandingPage';
import { RegisterPage } from './pages/RegisterPage';
import { VerifyOtpPage } from './pages/VerifyOtpPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { CreatePlanPage } from './pages/CreatePlanPage';
import { TimetablePage } from './pages/TimetablePage';
import { MyPlansPage } from './pages/MyPlansPage';
import { ProgressTrackerPage } from './pages/ProgressTrackerPage';
import { AboutPage } from './pages/AboutPage';

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              {/* Public routes */}
              <Route index element={<LandingPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="verify-otp" element={<VerifyOtpPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="about" element={<AboutPage />} />

              {/* Protected routes - only accessible when logged in */}
              <Route
                path="dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="create-plan"
                element={
                  <ProtectedRoute>
                    <CreatePlanPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="timetable"
                element={
                  <ProtectedRoute>
                    <TimetablePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="my-plans"
                element={
                  <ProtectedRoute>
                    <MyPlansPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="progress"
                element={
                  <ProtectedRoute>
                    <ProgressTrackerPage />
                  </ProtectedRoute>
                }
              />

              <Route path="prompt-analysis" element={<Navigate to="/dashboard" replace />} />
              <Route path="settings" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
