import React from 'react';
import { LogOut, Sprout } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Shell({ title, subtitle, action, children }) {
  const { user, logout } = useAuth();

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <Sprout size={20} />
          </div>
          <div>
            <p className="eyebrow">ANNADHAN</p>
            <h1>{title}</h1>
            {subtitle && <p className="subtitle">{subtitle}</p>}
          </div>
        </div>
        <div className="top-actions">
          <span className="user-chip">{user?.name}</span>
          {action}
          <button className="icon-button danger" type="button" onClick={logout} title="Sign out">
            <LogOut size={16} />
          </button>
        </div>
      </header>
      {children}
    </main>
  );
}
