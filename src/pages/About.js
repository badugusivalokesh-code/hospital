/**
 * About.js — Hospital About page
 * Demonstrates: useState, useEffect, list rendering, API integration (useFetch)
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { STATS } from '../utils/data';
import './About.css';

/* Team members data */
const TEAM = [
  { name: 'Dr. Venkat Rao',     role: 'Chief Medical Officer',  avatar: '', exp: '30 yrs' },
  { name: 'Ms. Lakshmi Devi',   role: 'Chief Nursing Officer',  avatar: '', exp: '22 yrs' },
  { name: 'Mr. Suresh Kumar',   role: 'Hospital Administrator', avatar: '', exp: '18 yrs' },
  { name: 'Dr. Asha Reddy',     role: 'Head of Cardiology',     avatar: '', exp: '25 yrs' },
];

const TIMELINE = [
  { year: '2006', event: 'Opened the state-of-the-art Diagnostic Imaging Centre.' },
  { year: '2013', event: 'Received National Quality Accreditation (NABH) certification.' },
  { year: '2019', event: 'Launched 24/7 Telemedicine consultations and digital patient records.' },
  { year: '2024', event: 'Expanded to 500 beds. Inaugurated the new Oncology & Cancer Care wing.' },
];

const VALUES = [
  { icon: '❤️', title: 'Compassion',  desc: 'Every patient is treated with empathy and dignity, always.' },
  { icon: '🔬', title: 'Excellence',  desc: 'Evidence-based medicine and continuous quality improvement.' },
  { icon: '🤝', title: 'Integrity',   desc: 'Transparent, honest care that puts patients first.' },
  { icon: '🌱', title: 'Innovation',  desc: 'Embracing the latest medical technology for better outcomes.' },
];

export default function About() {
  /* Animate count-up for stats */
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-tag">Our Story</p>
          <h1>About MediCare Hospital</h1>
          <p>35 years of healing, innovation, and compassionate service to the community.</p>
        </div>
      </div>

      {/* Mission */}
      <section className="section">
        <div className="container about-mission-grid">
          <div className="about-mission-text">
            <span className="badge badge-blue" style={{ marginBottom: 16 }}>Our Mission</span>
            <h2>Healing Lives,<br />Building Trust</h2>
            <p>
              MediCare Hospital was founded on a simple belief: every person deserves access to
              world-class healthcare delivered with warmth and respect. Today, we are one of
              Andhra Pradesh's leading multi-specialty hospitals, serving over 48,000 patients
              annually across 20+ departments.
            </p>
            <p style={{ marginTop: 16 }}>
              Our team of 120+ specialists, 300+ nursing staff, and 200+ support professionals
              work together to provide seamless, patient-centered care from admission to recovery.
            </p>
            <div style={{ display:'flex', gap:14, marginTop:28, flexWrap:'wrap' }}>
              <Link to="/services" className="btn btn-primary">Our Services</Link>
              <Link to="/contact" className="btn btn-outline">Get in Touch</Link>
            </div>
          </div>
          <div className="about-mission-img">
            <div className="about-img-card">
              <div className="about-img-icon">🏥</div>
              <h3>MediCare Hospital</h3>
              <p>Nellore, Andhra Pradesh</p>
              <div className="about-badges">
                <span className="badge badge-teal">NABH Accredited</span>
                <span className="badge badge-blue">ISO 9001:2015</span>
                <span className="badge badge-amber">JCI Certified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section about-stats-section">
        <div className="container">
          <div className="about-stats-grid">
            {STATS.map((s, i) => (
              <div key={i} className={`about-stat-card ${visible ? 'visible' : ''}`}
                style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="about-stat-value">{s.value}</span>
                <span className="about-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div className="section-header" style={{ textAlign:'center', marginBottom:48 }}>
            <span className="badge badge-blue">What We Stand For</span>
            <h2 style={{ fontSize:'clamp(1.8rem,3vw,2.5rem)', margin:'12px 0' }}>Our Core Values</h2>
          </div>
          <div className="values-grid">
            {VALUES.map(v => (
              <div key={v.title} className="value-card card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section" style={{ background:'var(--grey-100)' }}>
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:48 }}>
            <span className="badge badge-teal">Our Journey</span>
            <h2 style={{ fontSize:'clamp(1.8rem,3vw,2.5rem)', margin:'12px 0' }}>20 Years of Excellence</h2>
          </div>
          <div className="timeline">
            {TIMELINE.map((t, i) => (
              <div key={t.year} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-dot" />
                <div className="timeline-card card">
                  <span className="timeline-year">{t.year}</span>
                  <p>{t.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:48 }}>
            <span className="badge badge-blue">Leadership</span>
            <h2 style={{ fontSize:'clamp(1.8rem,3vw,2.5rem)', margin:'12px 0' }}>Meet Our Team</h2>
          </div>
          <div className="team-grid">
            {TEAM.map(m => (
              <div key={m.name} className="team-card card">
                <div className="team-avatar">{m.avatar}</div>
                <h3>{m.name}</h3>
                <p className="team-role">{m.role}</p>
                <span className="badge badge-blue">{m.exp} experience</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
