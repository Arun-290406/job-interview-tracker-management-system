// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

// Auth
import LoginForm from "./components/auth/LoginForm";
import RegisterForm from "./components/auth/RegisterForm";

// Dashboards
import CandidateDashboard from "./components/dashboard/CandidateDashboard";
import CounselorDashboard from "./components/dashboard/CounselorDashboard";
import AdminDashboard from "./components/dashboard/AdminDashboard";

// Applications
import ApplicationList from "./components/applications/ApplicationList";
import ApplicationDetails from "./components/applications/ApplicationDetails";
import ApplicationForm from "./components/applications/ApplicationForm";
import ApplicationFilters from "./components/applications/ApplicationFilters";

// Interviews
import InterviewScheduler from "./components/interviews/InterviewScheduler";
import InterviewPrep from "./components/interviews/InterviewPrep";
import InterviewFeedback from "./components/interviews/InterviewFeedback";

// Companies
import CompanySearch from "./components/companies/CompanySearch";
import CompanyProfile from "./components/companies/CompanyProfile";
import CompanyComparison from "./components/companies/CompanyComparison";

// Documents
import DocumentLibrary from "./components/documents/DocumentLibrary";
import ResumeBuilder from "./components/documents/ResumeBuilder";
import CoverLetterTemplates from "./components/documents/CoverLetterTemplates";

// Analytics
import ApplicationAnalytics from "./components/analytics/ApplicationAnalytics";
import InterviewMetrics from "./components/analytics/InterviewMetrics";
import MarketInsights from "./components/analytics/MarketInsights";

// Common
import Header from "./components/common/Header";
import Sidebar from "./components/common/Sidebar";
import Footer from "./components/common/Footer";
import ErrorBoundary from "./components/common/ErrorBoundary";
import LoadingSpinner from "./components/common/LoadingSpinner";

// Styles
import "./styles/globals.css";
import "./styles/components.css";
import "./styles/themes.css";

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

// ✅ Layout wrapper
function AppLayout({ children }) {
  return (
    <div className="app-container">
      <Header />
      <div className="main-layout">
        <Sidebar />
        <main className="content-area">
          <React.Suspense fallback={<LoadingSpinner />}>
            {children}
          </React.Suspense>
        </main>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <ErrorBoundary>
          <Routes>
            {/* Public */}
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegisterForm />} />

            {/* Protected */}
            <Route
              path="/candidate"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <CandidateDashboard />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/counselor"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <CounselorDashboard />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <AdminDashboard />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            {/* Applications */}
            <Route
              path="/applications"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <ApplicationList />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/applications/new"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <ApplicationForm />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/applications/:id"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <ApplicationDetails />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/applications/filters"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <ApplicationFilters />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            {/* Interviews */}
            <Route
              path="/interviews/schedule"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <InterviewScheduler />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/interviews/prep"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <InterviewPrep />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/interviews/feedback"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <InterviewFeedback />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            {/* Companies */}
            <Route
              path="/companies"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <CompanySearch />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/companies/:id"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <CompanyProfile />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/companies/compare"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <CompanyComparison />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            {/* Documents */}
            <Route
              path="/documents"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <DocumentLibrary />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/documents/resume"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <ResumeBuilder />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/documents/cover-letter"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <CoverLetterTemplates />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            {/* Analytics */}
            <Route
              path="/analytics/applications"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <ApplicationAnalytics />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics/interviews"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <InterviewMetrics />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics/market"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <MarketInsights />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            {/* Default Redirect */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </ErrorBoundary>
      </Router>
    </AuthProvider>
  );
}

export default App;
