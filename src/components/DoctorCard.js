/**
 * DoctorCard.js — Reusable card for displaying a doctor.
 * Demonstrates: Props, conditional rendering
 */
import React from 'react';
import { Link } from 'react-router-dom';
import './DoctorCard.css';

export default function DoctorCard({ doctor, onBook }) {
  const { id, name, specialty, avatar, exp, rating, available, fee } = doctor;

  return (
    <div className="doctor-card card">
      {/* Avatar */}
      <div className="dc-avatar">{avatar}</div>

      {/* Info */}
      <div className="dc-body">
        <h3 className="dc-name">{name}</h3>
        <p className="dc-specialty">{specialty}</p>
        <div className="dc-meta">
          <span>⭐ {rating}</span>
          <span>•</span>
          <span>{exp} yrs exp.</span>
          <span>•</span>
          <span>₹{fee}</span>
        </div>

        {/* Availability badge — conditional rendering */}
        <div className={`dc-status badge ${available ? 'badge-teal' : 'badge-coral'}`}>
          {available ? '● Available' : '● Unavailable'}
        </div>
      </div>

      {/* Actions */}
      <div className="dc-actions">
        <Link to={`/doctors/${id}`} className="btn btn-outline btn-sm">View Profile</Link>
        {available && (
          <button className="btn btn-primary btn-sm" onClick={() => onBook && onBook(doctor)}>
            Book
          </button>
        )}
      </div>
    </div>
  );
}
