import { LockKeyhole, Sprout } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance.js';
import { useAuth } from '../context/AuthContext.jsx';

function routeFor(role) {
  return { ADMIN: '/admin', DONOR: '/donor', NGO: '/ngo', VOLUNTEER: '/volunteer' }[role] || '/login';
}

export default function Login() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const { login }               = useAuth();
  const navigate                = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const response = await api.post('/auth/login', { email, password });
      login(response.data);
      navigate(routeFor(response.data.role), { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    }
  };

  return (
    <main className="auth-screen">
      {/* Left brand panel */}
      <div className="auth-brand-panel">
        <div className="brand-wordmark">
          <div className="brand-icon"><Sprout size={24} /></div>
          <h1>ANNADHAN</h1>
        </div>
        <p className="auth-tagline">
          Feeding communities,<br /><em>one donation at a time.</em>
        </p>
        <p className="auth-desc">
          A platform connecting food donors, NGOs, and volunteers to
          ensure surplus food reaches those who need it most.
        </p>
        <div className="auth-pillars">
          <div className="auth-pillar"><span className="pillar-dot" />Verified NGO partners</div>
          <div className="auth-pillar"><span className="pillar-dot" />Real-time volunteer tracking</div>
          <div className="auth-pillar"><span className="pillar-dot" />End-to-end donation visibility</div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-form-panel">
        <div className="auth-panel">
          <div className="auth-form-header">
            <h2>Welcome back</h2>
            <p>Sign in to continue your impact.</p>
          </div>
          {error && <p className="alert error">{error}</p>}
          <form onSubmit={handleSubmit} className="form-stack">
            <label>
              Email address
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
            </label>
            <label>
              Password
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Your password" />
            </label>
            <button className="primary-button" type="submit" style={{ width: '100%', marginTop: '4px' }}>
              <LockKeyhole size={16} />
              Sign In
            </button>
          </form>
          <p className="auth-link">
            No account? <Link to="/register">Create one</Link>
          </p>
          <p className="demo-note">
            Admin demo &mdash; admin@annadhan.local &nbsp;/&nbsp; admin1234
          </p>
        </div>
      </div>
    </main>
  );
}
