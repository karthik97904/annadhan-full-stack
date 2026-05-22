import { ArrowLeft, LocateFixed, Send } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance.js';
import Shell from '../components/Shell.jsx';
import useLiveLocation from '../hooks/useLiveLocation.js';

export default function DonatePage() {
  const [form, setForm]     = useState({ foodName: '', quantity: '', description: '', pickupAddress: '', pickupLatitude: null, pickupLongitude: null });
  const [message, setMessage] = useState('');
  const { location, status, error, start } = useLiveLocation();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/donations', {
        ...form,
        pickupLatitude:  location?.latitude  ?? form.pickupLatitude,
        pickupLongitude: location?.longitude ?? form.pickupLongitude,
      });
      setMessage('Donation submitted successfully.');
      setTimeout(() => navigate('/donor'), 800);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to submit donation.');
    }
  };

  return (
    <Shell
      title="Donate Food"
      subtitle="Share surplus food with verified NGOs and volunteers."
      action={
        <button className="icon-button" type="button" onClick={() => navigate('/donor')} title="Back to dashboard">
          <ArrowLeft size={16} />
        </button>
      }
    >
      <section className="content-narrow">
        {message && <p className="alert success">{message}</p>}

        <form className="form-stack surface" onSubmit={handleSubmit}>
          {/* Location attachment */}
          <div className="form-hero">
            <div>
              <p className="eyebrow">Smart Pickup</p>
              <h2>Attach your pickup location</h2>
              <p>Your GPS coordinates help NGOs and volunteers reach the food faster.</p>
            </div>
            <button className="secondary-button compact-button" type="button" onClick={start} style={{ flexShrink: 0 }}>
              <LocateFixed size={15} /> Use My Location
            </button>
          </div>

          <div className="location-strip">
            <span>{status}</span>
            <strong>
              {location
                ? `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`
                : 'Coordinates not attached yet'}
            </strong>
            {error && <em style={{ color: 'var(--red)', fontWeight: 600 }}>{error}</em>}
          </div>

          {/* Donation details */}
          <label>
            Food Name
            <input name="foodName" placeholder="e.g. Rice, biryani, chapati" value={form.foodName} onChange={handleChange} required />
          </label>
          <label>
            Quantity
            <input name="quantity" placeholder="e.g. 10 kg, 50 plates" value={form.quantity} onChange={handleChange} required />
          </label>
          <label>
            Description
            <textarea name="description" rows="4" placeholder="Freshness, packaging, serving notes..." value={form.description} onChange={handleChange} />
          </label>
          <label>
            Pickup Address
            <input name="pickupAddress" placeholder="Full street address for pickup" value={form.pickupAddress} onChange={handleChange} required />
          </label>

          <button className="primary-button" type="submit" style={{ width: '100%' }}>
            <Send size={16} /> Submit Donation
          </button>
        </form>
      </section>
    </Shell>
  );
}
