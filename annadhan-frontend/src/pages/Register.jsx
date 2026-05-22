import { Sprout, UserPlus } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance.js';

const ROLES = [
  { value: 'DONOR',     label: 'Donor',     desc: 'Share surplus food with the community' },
  { value: 'NGO',       label: 'NGO',        desc: 'Accept and coordinate food distribution' },
  { value: 'VOLUNTEER', label: 'Volunteer',  desc: 'Pick up and deliver food to NGOs' },
];

export default function Register() {
  const [form, setForm]       = useState({ name: '', email: '', password: '', role: 'DONOR' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const navigate              = useNavigate();

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      await api.post('/auth/register', form);
      setIsError(false);
      setMessage('Account created. Redirecting to login...');
      setTimeout(() => navigate('/login'), 900);
    } catch (err) {
      setIsError(true);
      setMessage(err.response?.data?.message || 'Registration failed');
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
          Join the network.<br /><em>Make a difference.</em>
        </p>
        <p className="auth-desc">
          Choose your role and become part of a growing ecosystem reducing
          food waste and fighting hunger across communities.
        </p>
        <div className="auth-pillars">
          {ROLES.map((r) => (
            <div className="auth-pillar" key={r.value}>
              <span className="pillar-dot" />
              <span><strong style={{ color: '#fff' }}>{r.label}</strong> &mdash; {r.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-form-panel">
        <div className="auth-panel">
          <div className="auth-form-header">
            <h2>Create an account</h2>
            <p>Choose your role and join the platform.</p>
          </div>
          {message && <p className={`alert ${isError ? 'error' : 'success'}`}>{message}</p>}
          <form onSubmit={handleSubmit} className="form-stack">
            <label>
              Full name
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" />
            </label>
            <label>
              Email address
              <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" />
            </label>
            <label>
              Password
              <input name="password" type="password" value={form.password} onChange={handleChange} required minLength={6} placeholder="At least 6 characters" />
            </label>
            <label>
              I am a
              <select name="role" value={form.role} onChange={handleChange}>
                {ROLES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </label>
            <button className="primary-button" type="submit" style={{ width: '100%', marginTop: '4px' }}>
              <UserPlus size={16} />
              Create Account
            </button>
          </form>
          <p className="auth-link">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
