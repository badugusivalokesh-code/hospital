/**
 * ServicesList.js — Parent route: /services
 * Demonstrates: list rendering, Link navigation, Outlet for nested routes
 */
import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { SERVICES } from '../../utils/data';
import './Services.css';

export default function ServicesList() {
  const location = useLocation();
  // If we're on a nested route, the Outlet will render; show breadcrumb
  const isNested = location.pathname !== '/services';

  if (isNested) {
    // Render the nested service detail via Outlet
    return (
      <div>
        <div className="breadcrumb-bar">
          <div className="container breadcrumb-inner">
            <Link to="/services">← All Services</Link>
          </div>
        </div>
        <Outlet />
      </div>
    );
  }

  return (
    <div>
      {/* Page hero */}
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-tag">What We Offer</p>
          <h1>Our Medical Services</h1>
          <p>Comprehensive healthcare across 20+ specialities, delivered with compassion.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="services-detail-grid">
            {SERVICES.map(svc => (
              <Link to={`/services/${svc.slug}`} key={svc.id} className="svc-list-card card">
                <div className="svc-list-icon" style={{ background: svc.color }}>
                  {svc.icon}
                </div>
                <div className="svc-list-body">
                  <h3>{svc.title}</h3>
                  <p className="svc-list-tag" style={{ color: svc.accent }}>{svc.tagline}</p>
                  <p className="svc-list-desc">{svc.description}</p>
                  <ul className="svc-features">
                    {svc.features.map(f => <li key={f}>✓ {f}</li>)}
                  </ul>
                  <span className="btn btn-outline btn-sm" style={{ marginTop: 16, display: 'inline-flex' }}>
                    Learn More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
