/**
 * NotFound.js — 404 page
 * Demonstrates: useNavigate, conditional rendering
 */
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  const navigate        = useNavigate();
  const [count, setCount] = useState(10);

  /* Auto-redirect countdown */
  useEffect(() => {
    if (count <= 0) { navigate('/'); return; }
    const t = setTimeout(() => setCount(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [count, navigate]);

  return (
    <div className="not-found">
      <div className="nf-content">
        <div className="nf-code">404</div>
        <h1>Page Not Found</h1>
        <p>
          Oops! The page you're looking for doesn't exist or has been moved.
          You'll be redirected to the home page in <strong>{count}</strong> seconds.
        </p>
        <div className="nf-actions">
          <Link to="/"            className="btn btn-primary">🏠 Go Home</Link>
          <button onClick={() => navigate(-1)} className="btn btn-outline">← Go Back</button>
          <Link to="/appointments" className="btn btn-teal">📅 Book Appointment</Link>
        </div>
        <div className="nf-links">
          <p>Quick links:</p>
          <div className="nf-quick">
            {[
              { to:'/services',     label:'Services'     },
              { to:'/doctors',      label:'Doctors'      },
              { to:'/about',        label:'About'        },
              { to:'/contact',      label:'Contact'      },
            ].map(l => (
              <Link key={l.to} to={l.to} className="nf-chip">{l.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
