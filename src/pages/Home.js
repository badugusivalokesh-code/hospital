/**
 * Home.js — Landing page
 * Demonstrates: useState, useEffect, list rendering, conditional rendering,
 *               component composition, Link navigation
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import DoctorCard from '../components/DoctorCard';
import { DOCTORS, SERVICES, STATS, TESTIMONIALS } from '../utils/data';
import { useApp } from '../context/AppContext';
import './Home.css';

export default function Home() {
  const { showToast }            = useApp();
  const [activeTest, setActiveTest] = useState(0); // testimonial carousel index
  const [searched, setSearched]  = useState('');

  /* Auto-rotate testimonials every 4 seconds */
  useEffect(() => {
    const id = setInterval(() => {
      setActiveTest(i => (i + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(id); // cleanup
  }, []);

  /* Filter featured doctors (available only, max 4) */
  const featuredDocs = DOCTORS.filter(d => d.available).slice(0, 4);

  /* Handle quick-search */
  const handleSearch = (e) => {
    e.preventDefault();
    if (searched.trim()) {
      showToast(`Searching for "${searched}"…`, 'info');
    }
  };

  return (
    <div className="home">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="badge badge-blue hero-badge">🏥 Nellore's Trusted Hospital</span>
          <h1 className="hero-title">
            Your Health,<br />
            <em>Our Priority</em>
          </h1>
          <p className="hero-sub">
            Compassionate care backed by 35 years of clinical excellence.
            Book appointments, access specialists, and manage your health — all in one place.
          </p>

          {/* Quick-search bar */}
          <form className="hero-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search doctors, services, departments…"
              value={searched}
              onChange={e => setSearched(e.target.value)}
              className="form-input hero-search-input"
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>

          <div className="hero-cta">
            <Link to="/appointments" className="btn btn-primary">Book Appointment</Link>
            <Link to="/services"     className="btn btn-outline hero-btn-outline">Our Services</Link>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────── */}
      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((s, i) => (
              <StatCard key={i} value={s.value} label={s.label} icon={['🏥','👨‍⚕️','🏆','🛏'][i]} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-teal">What We Offer</span>
            <h2 className="section-title">World-Class Medical Services</h2>
            <p className="section-sub">
              Specialised departments equipped with the latest technology and staffed by expert clinicians.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map(svc => (
              <Link to={`/services/${svc.slug}`} key={svc.id} className="svc-card card">
                <div className="svc-icon" style={{ background: svc.color }}>
                  {svc.icon}
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.tagline}</p>
                <span className="svc-arrow">→</span>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/services" className="btn btn-outline">View All Services</Link>
          </div>
        </div>
      </section>

      {/* ── Featured Doctors ─────────────────────────────── */}
      <section className="section" style={{ background: 'var(--grey-100)' }}>
        <div className="container">
          <div className="section-header">
            <span className="badge badge-blue">Our Team</span>
            <h2 className="section-title">Meet Our Specialists</h2>
          </div>

          <div className="doctors-grid">
            {featuredDocs.map(doc => (
              <DoctorCard
                key={doc.id}
                doctor={doc}
                onBook={() => showToast(`Redirecting to book ${doc.name}…`, 'info')}
              />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/doctors" className="btn btn-primary">All Doctors</Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-teal">Patient Stories</span>
            <h2 className="section-title">What Our Patients Say</h2>
          </div>

          <div className="testimonial-carousel">
            {/* Conditional rendering: show active testimonial */}
            {TESTIMONIALS.map((t, i) => (
              <div key={t.id} className={`testimonial ${i === activeTest ? 'active' : ''}`}>
                <div className="testimonial-stars">{'⭐'.repeat(t.rating)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <p className="testimonial-name">— {t.name}</p>
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="testimonial-dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === activeTest ? 'active' : ''}`}
                onClick={() => setActiveTest(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Emergency Banner ─────────────────────────────── */}
      <section className="emergency-banner">
        <div className="container emergency-inner">
          <div>
            <h2>🚨 24 / 7 Emergency Services</h2>
            <p>Our emergency team is always ready. Don't hesitate — call us immediately.</p>
          </div>
          <a href="tel:+918612345678" className="btn btn-danger"> Call Emergency</a>
        </div>
      </section>

    </div>
  );
}
