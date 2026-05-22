import React from 'react';
import { LocateFixed, MapPinned, Navigation, Pause } from 'lucide-react';
import useLiveLocation from '../hooks/useLiveLocation.js';

export default function LocationPanel({ compact = false }) {
  const { location, status, error, start, stop, isWatching } = useLiveLocation();

  return (
    <section className={compact ? 'location-panel compact-location' : 'location-panel'}>
      <div>
        <p className="eyebrow">Live Location</p>
        <h2>{status}</h2>
        <p className="muted">
          {location
            ? `${location.latitude}, ${location.longitude} | ${location.accuracy}m | ${location.updatedAt}`
            : 'Start sharing to track your current position in real time.'}
        </p>
        {error && <p className="location-error">{error}</p>}
      </div>
      <div className="button-row">
        <button className="primary-button compact-button" type="button" onClick={start}>
          <LocateFixed size={18} />
          Share Live
        </button>
        <button className="secondary-button compact-button" type="button" onClick={stop} disabled={!isWatching}>
          <Pause size={18} />
          Pause
        </button>
        {location && (
          <a
            className="secondary-button compact-button"
            href={`https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`}
            target="_blank"
            rel="noreferrer"
          >
            <MapPinned size={18} />
            Open Map
          </a>
        )}
      </div>
      {location && (
        <div className="mini-map" aria-label="Current live location preview">
          <Navigation size={34} />
          <span>{location.latitude}</span>
          <span>{location.longitude}</span>
        </div>
      )}
    </section>
  );
}

