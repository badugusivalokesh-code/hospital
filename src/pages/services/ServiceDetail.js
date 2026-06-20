/**
 * ServiceDetail.js — Nested route: /services/:slug
 * Demonstrates: useParams, conditional rendering, list rendering
 */
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICES, DOCTORS } from '../../utils/data';
import DoctorCard from '../../components/DoctorCard';
import { useApp } from '../../context/AppContext';

export default function ServiceDetail() {
  const { slug }      = useParams();  // extract :slug from URL
  const { showToast } = useApp();

  // Find the matching service
  const svc = SERVICES.find(s => s.slug === slug);

  // Conditional rendering: 404-like fallback
  if (!svc) {
    return (
      <div className="empty-state" style={{ padding: '80px 20px' }}>
        <div className="icon">🔍</div>
        <h3>Service not found</h3>
        <Link to="/services" className="btn btn-primary" style={{ marginTop: 16 }}>Browse Services</Link>
      </div>
    );
  }

  // Find doctors matching this specialty
  const relatedDocs = DOCTORS.filter(d =>
    d.specialty.toLowerCase().includes(svc.title.toLowerCase().split(' ')[0].toLowerCase())
  );

  return (
    <div>
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-tag">{svc.tagline}</p>
          <h1>{svc.icon} {svc.title}</h1>
          <p>{svc.description}</p>
          <Link to="/appointments" className="btn btn-primary" style={{ marginTop: 24 }}>
            Book Appointment
          </Link>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Features */}
          <h2 style={{ marginBottom: 24 }}>What's Included</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginBottom: 60 }}>
            {svc.features.map(f => (
              <div key={f} className="card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: svc.accent, fontSize: '1.4rem' }}>✦</span>
                <span style={{ fontWeight: 600, fontSize: '.9rem' }}>{f}</span>
              </div>
            ))}
          </div>

          {/* Related doctors */}
          {relatedDocs.length > 0 && (
            <>
              <h2 style={{ marginBottom: 24 }}>Specialists in {svc.title}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
                {relatedDocs.map(doc => (
                  <DoctorCard key={doc.id} doctor={doc}
                    onBook={() => showToast(`Booking ${doc.name}…`, 'info')} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
