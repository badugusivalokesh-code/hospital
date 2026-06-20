/**
 * DoctorDetail.js — Single doctor profile page
 * Demonstrates: useParams, useNavigate, conditional rendering
 */
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { DOCTORS } from '../utils/data';

import './DoctorDetail.css';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export default function DoctorDetail() {
  const { id }        = useParams();
  const navigate      = useNavigate();
  

  // Find doctor by id (useParams returns string, so parse)
  const doc = DOCTORS.find(d => d.id === parseInt(id));

  if (!doc) {
    return (
      <div className="empty-state" style={{ padding: '80px 20px' }}>
        <div className="icon">👨‍⚕️</div>
        <h3>Doctor not found</h3>
        <button onClick={() => navigate(-1)} className="btn btn-primary" style={{ marginTop: 16 }}>Go Back</button>
      </div>
    );
  }

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-tag">{doc.specialty}</p>
          <h1>{doc.avatar} {doc.name}</h1>
          <p>⭐ {doc.rating} · {doc.exp} years experience · Consultation fee: ₹{doc.fee}</p>
        </div>
      </div>

      <section className="section">
        <div className="container doctor-detail-grid">

          {/* Left: info */}
          <div className="dd-left">
            <div className="card dd-card">
              <div className="dd-avatar">{doc.avatar}</div>
              <h2>{doc.name}</h2>
              <p className="dd-spec">{doc.specialty}</p>
              <div className={`badge ${doc.available ? 'badge-teal' : 'badge-coral'}`} style={{ marginBottom: 20 }}>
                {doc.available ? '● Available today' : '● On leave'}
              </div>
              <div className="dd-stats">
                <div><span>⭐ {doc.rating}</span><small>Rating</small></div>
                <div><span>{doc.exp}yr</span><small>Experience</small></div>
                <div><span>₹{doc.fee}</span><small>Consult fee</small></div>
              </div>
              {doc.available && (
                <Link
                  to={`/appointments?doctorId=${doc.id}`}
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Book Appointment
                </Link>
              )}
            </div>
          </div>

          {/* Right: schedule + about */}
          <div className="dd-right">
            <div className="card" style={{ padding: 28, marginBottom: 20 }}>
              <h3 style={{ marginBottom: 16 }}>About</h3>
              <p style={{ color: 'var(--grey-600)', lineHeight: 1.8 }}>
                Dr. {doc.name.split(' ').slice(-1)[0]} is a highly experienced {doc.specialty} specialist
                with {doc.exp} years of clinical practice. Trained at leading medical institutions,
                they bring a patient-centric approach focused on evidence-based outcomes.
              </p>
            </div>

            <div className="card" style={{ padding: 28 }}>
              <h3 style={{ marginBottom: 16 }}>Weekly Schedule</h3>
              <div className="schedule-grid">
                {DAYS.map(day => (
                  <div key={day} className="schedule-day">
                    <span className="day-label">{day}</span>
                    <span className="day-slot">
                      {doc.available ? '9 AM – 5 PM' : 'Off'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
