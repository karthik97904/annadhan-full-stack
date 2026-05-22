import { MapPinned, RefreshCcw } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import api from '../api/axiosInstance.js';
import Shell from '../components/Shell.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { mapUrlFor } from '../utils/maps.js';

const ROLE_COLORS = {
  ADMIN:     { bg: '#fef2f2', color: '#b91c1c', border: '#fecaca' },
  DONOR:     { bg: '#f0fdf4', color: '#166534', border: '#bbf7d0' },
  NGO:       { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  VOLUNTEER: { bg: '#fdf8f0', color: '#92400e', border: '#f2cdb5' },
};

function RoleBadge({ role }) {
  const s = ROLE_COLORS[role] || {};
  return (
    <span style={{
      display: 'inline-block',
      fontSize: '11px', fontWeight: 700, letterSpacing: '.04em',
      textTransform: 'uppercase', padding: '3px 9px', borderRadius: '6px',
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
    }}>
      {role}
    </span>
  );
}

export default function AdminDashboard() {
  const [stats, setStats]         = useState({});
  const [users, setUsers]         = useState([]);
  const [donations, setDonations] = useState([]);

  const load = async () => {
    const [sr, ur, dr] = await Promise.all([
      api.get('/admin/dashboard'),
      api.get('/admin/users'),
      api.get('/admin/donations'),
    ]);
    setStats(sr.data);
    setUsers(ur.data);
    setDonations(dr.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <Shell
      title="Admin Dashboard"
      subtitle="Monitor users, donations, and delivery progress."
      action={
        <button className="icon-button" type="button" onClick={load} title="Refresh data">
          <RefreshCcw size={16} />
        </button>
      }
    >
      <section className="stats-grid">
        <div className="stat"><strong>{stats.totalUsers ?? 0}</strong><span>Total Users</span></div>
        <div className="stat"><strong>{stats.totalDonations ?? 0}</strong><span>Donations</span></div>
        <div className="stat"><strong>{stats.available ?? 0}</strong><span>Available</span></div>
        <div className="stat"><strong>{stats.delivered ?? 0}</strong><span>Delivered</span></div>
      </section>

      <section className="two-column">
        <div className="surface">
          <div className="section-heading">
            <h2>Registered Users</h2>
            <span>{users.length} total</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 600 }}>{u.name}</td>
                    <td style={{ color: 'var(--muted)', fontSize: '13px' }}>{u.email}</td>
                    <td><RoleBadge role={u.role} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="surface">
          <div className="section-heading">
            <h2>All Donations</h2>
            <span>{donations.length} total</span>
          </div>
          <div className="item-grid compact-grid">
            {donations.map((d) => (
              <article className="item-card" key={d.id}>
                <div className="item-card-head">
                  <strong>{d.foodName}</strong>
                  <StatusBadge status={d.status} />
                </div>
                <p>{d.quantity}</p>
                <small>{d.pickupAddress}</small>
                {mapUrlFor(d) && (
                  <a className="secondary-button compact-button" href={mapUrlFor(d)} target="_blank" rel="noreferrer">
                    <MapPinned size={14} /> View on Map
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
