import { useEffect, useRef, useState } from 'react';

export default function useLiveLocation({ autoStart = false } = {}) {
  const watchId = useRef(null);
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState(autoStart ? 'Locating...' : 'Location idle');
  const [error, setError] = useState('');

  const stop = () => {
    if (watchId.current !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
      setStatus('Location paused');
    }
  };

  const start = () => {
    if (!navigator.geolocation) {
      setError('Location is not supported by this browser.');
      setStatus('Unavailable');
      return;
    }

    setError('');
    setStatus('Waiting for permission...');
    watchId.current = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          latitude: Number(position.coords.latitude.toFixed(6)),
          longitude: Number(position.coords.longitude.toFixed(6)),
          accuracy: Math.round(position.coords.accuracy),
          updatedAt: new Date().toLocaleTimeString()
        });
        setStatus('Live location active');
      },
      (geoError) => {
        setError(geoError.message || 'Unable to read your location.');
        setStatus('Location blocked');
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 12000
      }
    );
  };

  useEffect(() => {
    if (autoStart) {
      start();
    }
    return stop;
  }, []);

  return { location, status, error, start, stop, isWatching: watchId.current !== null };
}

