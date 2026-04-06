import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SignupForm from './pages/SignupForm';
import LoginForm from './pages/LoginForm';
import ResumeUpload from './pages/ResumeUpload';
import Result from './pages/Result';
import RankedCandidates from './pages/RankedCandidate';
import Dashboard from './pages/Dashboard';
import TestFetch from '../Fetch';
import ProtectedRoute from './components/common/ProtectedRoute'; 
import Plan from './pages/Plan';
import Payment from './pages/Payment';   // ✅ Import Payment
import MainLayout from './layouts/MainLayout';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/login" element={<LoginForm />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/upload"
          element={
            <ProtectedRoute>
              <MainLayout>
                <ResumeUpload />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/result"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Result />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/rankedcandidate"
          element={
            <ProtectedRoute>
              <MainLayout>
                <RankedCandidates />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/plan"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Plan />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Payment />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<SignupForm />} />
      </Routes>
    </Router>
  );
};

export default App;
