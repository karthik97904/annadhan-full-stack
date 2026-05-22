import { MapPinned, Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance.js';
import Shell from '../components/Shell.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { formatCoordinates, mapUrlFor } from '../utils/maps.js';

export default function DonorDashboard() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading]     = useState(true);
  const navigate                  = useNavigate();

  useEffect(() => {
    api.get('/donations/my')
      .then((r) => setDonations(r.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Shell
      title="My Donations"
      subtitle="Track your food donations from listing to delivery."
      action={
        <button className="primary-button compact-button" type="button" onClick={() => navigate('/donate')}>
          <Plus size={16} /> New Donation
        </button>
      }
    >
      <section className="surface">
        <div className="section-heading">
          <h2>Donation History</h2>
          <span>{donations.length} total</span>
        </div>

        {loading && <p className="muted">Loading your donations...</p>}
        {!loading && donations.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--muted)' }}>
            <p style={{ fontSize: '15px', marginBottom: '14px' }}>No donations yet.</p>
            <button className="primary-button" type="button" onClick={() => navigate('/donate')}>
              <Plus size={16} /> Make Your First Donation
            </button>
          </div>
        )}

        <div className="item-grid">
          {donations.map((d) => (
            <article className="item-card" key={d.id}>
              <div className="item-card-head">
                <strong>{d.foodName}</strong>
                <StatusBadge status={d.status} />
              </div>
              <p>{d.quantity}</p>
              <small>{d.pickupAddress}</small>
              <small>{formatCoordinates(d)}</small>
              {mapUrlFor(d) && (
                <a className="secondary-button compact-button" href={mapUrlFor(d)} target="_blank" rel="noreferrer">
                  <MapPinned size={14} /> View Pickup
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
