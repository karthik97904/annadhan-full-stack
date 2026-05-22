import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import DonatePage from './pages/DonatePage.jsx';
import DonorDashboard from './pages/DonorDashboard.jsx';
import Login from './pages/Login.jsx';
import NgoDashboard from './pages/NgoDashboard.jsx';
import Register from './pages/Register.jsx';
import VolunteerDashboard from './pages/VolunteerDashboard.jsx';

function homeForRole(role) {
  if (role === 'ADMIN') return '/admin';
  if (role === 'DONOR') return '/donor';
  if (role === 'NGO') return '/ngo';
  if (role === 'VOLUNTEER') return '/volunteer';
  return '/login';
}

function PrivateRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={homeForRole(user.role)} replace />;
  return children;
}

function RootRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? homeForRole(user.role) : '/login'} replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/donor" element={<PrivateRoute role="DONOR"><DonorDashboard /></PrivateRoute>} />
          <Route path="/donate" element={<PrivateRoute role="DONOR"><DonatePage /></PrivateRoute>} />
          <Route path="/ngo" element={<PrivateRoute role="NGO"><NgoDashboard /></PrivateRoute>} />
          <Route path="/volunteer" element={<PrivateRoute role="VOLUNTEER"><VolunteerDashboard /></PrivateRoute>} />
          <Route path="/admin" element={<PrivateRoute role="ADMIN"><AdminDashboard /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
