/**
 * Footer.js — Site footer with links and contact info
 */
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="brand-icon" style={{ fontSize: '1.5rem' }}>⚕</span>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--white)' }}>
            Medi<em style={{ color: 'var(--cobalt-lt)', fontStyle: 'normal' }}>Care</em>
          </span>
          <p>Compassionate care, cutting-edge medicine. Serving the community since 2006.</p>
          <div className="footer-socials">
            <span>📘</span><span>🐦</span><span>📸</span><span>▶️</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/doctors">Doctors</Link></li>
            <li><Link to="/appointments">Book Appointment</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Departments</h4>
          <ul>
            <li><Link to="/services/cardiology">Cardiology</Link></li>
            <li><Link to="/services/neurology">Neurology</Link></li>
            <li><Link to="/services/orthopedics">Orthopedics</Link></li>
            <li><Link to="/services/pediatrics">Pediatrics</Link></li>
            <li><Link to="/services/emergency">Emergency</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="contact-list">
            <li>📍 12 Health Avenue, Nellore, AP 524001</li>
            <li>📞 +91 861-234-5678</li>
            <li>✉️ info@medicare.hospital</li>
            <li>🕐 24 × 7 Emergency</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>© {new Date().getFullYear()} MediCare Hospital. All rights reserved.</p>
        <p>Built with React · Designed with care</p>
      </div>
    </footer>
  );
}
