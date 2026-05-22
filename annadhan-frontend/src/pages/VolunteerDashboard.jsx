import { Check, MapPinned, Navigation, PackageCheck, Radio } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import api from '../api/axiosInstance.js';
import Shell from '../components/Shell.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import useLiveLocation from '../hooks/useLiveLocation.js';
import { directionsUrl, formatCoordinates, mapUrlFor } from '../utils/maps.js';

export default function VolunteerDashboard() {
  const [tasks, setTasks]     = useState([]);
  const [message, setMessage] = useState('');
  const { location, status, error, start, stop, isWatching } = useLiveLocation();

  const fetchTasks = async () => {
    const r = await api.get('/volunteer/tasks');
    setTasks(r.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const updateTask = async (path) => {
    try {
      const r = await api.put(path);
      setMessage(r.data.message);
      fetchTasks();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Unable to update task.');
    }
  };

  return (
    <Shell
      title="Volunteer Dashboard"
      subtitle="Pick up accepted donations and mark them delivered."
    >
      {/* Live Location Panel */}
      <div className="location-panel">
        <div>
          <p className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {isWatching && (
              <span style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: '#22c55e', display: 'inline-block',
                boxShadow: '0 0 0 3px rgba(34,197,94,.3)',
                animation: 'pulse 1.8s ease-in-out infinite',
              }} />
            )}
            Live Tracker
          </p>
          <h2 style={{ fontFamily: 'Lora, serif', fontSize: '18px', marginBottom: '6px' }}>{status}</h2>
          <p className="muted" style={{ margin: 0 }}>
            {location
              ? `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)} — accuracy ${location.accuracy}m — ${location.updatedAt}`
              : 'Share your live location before starting a pickup route.'}
          </p>
          {error && <p className="location-error">{error}</p>}
        </div>
        <div className="button-row" style={{ flexShrink: 0 }}>
          <button className="primary-button compact-button" type="button" onClick={start}>
            <Navigation size={15} /> Start Live
          </button>
          <button className="secondary-button compact-button" type="button" onClick={stop} disabled={!isWatching}>
            Pause
          </button>
        </div>
      </div>

      {message && <p className="alert success" style={{ maxWidth: '1200px', margin: '0 auto 16px' }}>{message}</p>}

      {/* Tasks */}
      <section className="surface">
        <div className="section-heading">
          <h2>Delivery Tasks</h2>
          <span>{tasks.length} tasks</span>
        </div>

        {tasks.length === 0 && (
          <p className="muted" style={{ padding: '16px 0' }}>No delivery tasks assigned yet.</p>
        )}

        <div className="item-grid">
          {tasks.map((task) => (
            <article className="item-card" key={task.id}>
              <div className="item-card-head">
                <strong>{task.donation?.foodName}</strong>
                <StatusBadge status={task.status} />
              </div>
              <p>{task.donation?.quantity}</p>
              <small>{task.donation?.pickupAddress}</small>
              <small>{formatCoordinates(task.donation)}</small>
              <div className="button-row" style={{ flexWrap: 'wrap' }}>
                {mapUrlFor(task.donation) && (
                  <a className="secondary-button compact-button" href={mapUrlFor(task.donation)} target="_blank" rel="noreferrer">
                    <MapPinned size={14} /> Map
                  </a>
                )}
                {directionsUrl({ origin: location, destination: task.donation }) && (
                  <a className="secondary-button compact-button" href={directionsUrl({ origin: location, destination: task.donation })} target="_blank" rel="noreferrer">
                    <Navigation size={14} /> Route
                  </a>
                )}
                {task.status === 'ASSIGNED' && (
                  <button className="secondary-button compact-button" type="button" onClick={() => updateTask(`/volunteer/tasks/pickup/${task.id}`)}>
                    <PackageCheck size={14} /> Picked Up
                  </button>
                )}
                {task.status === 'PICKED_UP' && (
                  <button className="primary-button compact-button" type="button" onClick={() => updateTask(`/volunteer/tasks/deliver/${task.id}`)}>
                    <Check size={14} /> Delivered
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(34,197,94,.3); }
          50%       { box-shadow: 0 0 0 6px rgba(34,197,94,.1); }
        }
      `}</style>
    </Shell>
  );
}
