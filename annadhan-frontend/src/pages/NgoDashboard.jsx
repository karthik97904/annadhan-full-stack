import { CheckCircle2, MapPinned } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import api from '../api/axiosInstance.js';
import Shell from '../components/Shell.jsx';
import { formatCoordinates, mapUrlFor } from '../utils/maps.js';

export default function NgoDashboard() {
  const [donations, setDonations] = useState([]);
  const [message, setMessage]     = useState('');

  const fetchDonations = async () => {
    const r = await api.get('/ngo/donations');
    setDonations(r.data);
  };

  useEffect(() => { fetchDonations(); }, []);

  const acceptDonation = async (id) => {
    try {
      const r = await api.put(`/ngo/accept/${id}`);
      setMessage(r.data.message);
      fetchDonations();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Unable to accept donation.');
    }
  };

  return (
    <Shell
      title="NGO Dashboard"
      subtitle="Review available donations and assign delivery tasks."
    >
      {message && <p className="alert success">{message}</p>}

      <section className="surface">
        <div className="section-heading">
          <h2>Available Donations</h2>
          <span>{donations.length} open</span>
        </div>

        {donations.length === 0 && (
          <p className="muted" style={{ padding: '16px 0' }}>No donations available right now. Check back soon.</p>
        )}

        <div className="item-grid">
          {donations.map((d) => (
            <article className="item-card" key={d.id}>
              <div className="item-card-head">
                <strong>{d.foodName}</strong>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--muted)' }}>{d.quantity}</span>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--muted)' }}>{d.description || 'No additional notes.'}</p>
              <small>{d.pickupAddress}</small>
              <small>{formatCoordinates(d)}</small>
              <div className="button-row">
                {mapUrlFor(d) && (
                  <a className="secondary-button compact-button" href={mapUrlFor(d)} target="_blank" rel="noreferrer">
                    <MapPinned size={14} /> Map
                  </a>
                )}
                <button className="primary-button compact-button" type="button" onClick={() => acceptDonation(d.id)}>
                  <CheckCircle2 size={14} /> Accept
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
