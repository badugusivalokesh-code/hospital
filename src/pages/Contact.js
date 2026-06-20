/**
 * Contact.js — Contact page with form + API integration demo
 * Demonstrates: useState, form validation, useRef, useEffect (map),
 *               conditional rendering, API call (JSONPlaceholder)
 */
import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useFetch } from '../hooks/useFetch';
import './Contact.css';

const EMPTY = { name:'', email:'', phone:'', subject:'', message:'' };

function validate(f) {
  const e = {};
  if (!f.name.trim())                     e.name    = 'Name is required';
  if (!/\S+@\S+\.\S+/.test(f.email))     e.email   = 'Valid email required';
  if (f.phone && !/^\d{10}$/.test(f.phone)) e.phone = 'Enter valid 10-digit phone';
  if (!f.subject.trim())                  e.subject = 'Subject is required';
  if (f.message.trim().length < 20)       e.message = 'Message must be at least 20 characters';
  return e;
}

const INFO = [
  { icon:'📍', label:'Address',   val:'12 Health Avenue, Nellore, AP 524001' },
  { icon:'📞', label:'Phone',     val:'+91 861-234-5678' },
  { icon:'✉️', label:'Email',     val:'info@medicare.hospital' },
  { icon:'🕐', label:'Emergency', val:'24 × 7 · All days including holidays' },
  { icon:'🏥', label:'OPD Hours', val:'Mon–Sat: 8 AM – 8 PM' },
];

export default function Contact() {
  const { showToast }           = useApp();
  const [form, setForm]         = useState(EMPTY);
  const [errors, setErrors]     = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending]   = useState(false);
  const firstRef                = useRef(null); // useRef: auto-focus first field

  /* Auto-focus name field on mount */
  useEffect(() => { firstRef.current?.focus(); }, []);

  /* Fetch departments from public API for demo */
  const { data: departments, loading } = useFetch(
    'https://jsonplaceholder.typicode.com/users?_limit=5'
  );

  const change = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSending(true);
    /* Simulate API POST (JSONPlaceholder) */
    try {
      await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: form.subject, body: form.message, userId: 1 }),
      });
      setSubmitted(true);
      showToast('Message sent successfully!', 'success');
      setForm(EMPTY);
    } catch {
      showToast('Failed to send. Please try again.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-tag">Get in Touch</p>
          <h1>Contact Us</h1>
          <p>We're here to help — reach out for appointments, queries, or feedback.</p>
        </div>
      </div>

      <section className="section">
        <div className="container contact-grid">

          {/* Left: Info */}
          <div className="contact-info">
            <h2>Hospital Information</h2>
            <p style={{ color:'var(--grey-600)', marginBottom:28 }}>
              Our friendly team is available during working hours. For emergencies, call us any time.
            </p>

            <div className="info-list">
              {INFO.map(i => (
                <div key={i.label} className="info-row">
                  <span className="info-icon">{i.icon}</span>
                  <div>
                    <div className="info-label">{i.label}</div>
                    <div className="info-val">{i.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* API-fetched data: department contacts demo */}
            <div style={{ marginTop:36 }}>
              <h3 style={{ marginBottom:16, fontFamily:'var(--font-body)', fontSize:'1rem' }}>
                📋 Department Contacts
                {loading && <span style={{ fontSize:'.8rem', color:'var(--grey-400)', marginLeft:8 }}>Loading…</span>}
              </h3>
              {/* List rendering from API */}
              {departments && (
                <div className="dept-list">
                  {departments.map(d => (
                    <div key={d.id} className="dept-row">
                      <span style={{ fontWeight:600, fontSize:'.85rem' }}>{d.name}</span>
                      <span style={{ fontSize:'.78rem', color:'var(--grey-400)' }}>{d.email}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact-form-wrap card">

            {/* Conditional rendering: success or form */}
            {submitted ? (
              <div className="success-state">
                <div style={{ fontSize:'4rem' }}>✅</div>
                <h2>Message Sent!</h2>
                <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
                <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h2 style={{ marginBottom:28 }}>Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="contact-form" noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Your Name *</label>
                      <input ref={firstRef} name="name" value={form.name} onChange={change}
                        className={`form-input ${errors.name?'error':''}`} placeholder="Full name" />
                      {errors.name && <p className="form-error">{errors.name}</p>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input type="email" name="email" value={form.email} onChange={change}
                        className={`form-input ${errors.email?'error':''}`} placeholder="you@example.com" />
                      {errors.email && <p className="form-error">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Phone (optional)</label>
                      <input name="phone" value={form.phone} onChange={change} maxLength={10}
                        className={`form-input ${errors.phone?'error':''}`} placeholder="10-digit number" />
                      {errors.phone && <p className="form-error">{errors.phone}</p>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Subject *</label>
                      <input name="subject" value={form.subject} onChange={change}
                        className={`form-input ${errors.subject?'error':''}`} placeholder="How can we help?" />
                      {errors.subject && <p className="form-error">{errors.subject}</p>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Message * <span style={{ color:'var(--grey-400)', fontWeight:400 }}>
                      ({form.message.length}/500)
                    </span></label>
                    <textarea name="message" value={form.message} onChange={change} maxLength={500}
                      className={`form-textarea ${errors.message?'error':''}`}
                      placeholder="Write your message here (min. 20 characters)…"
                      style={{ minHeight:140 }} />
                    {errors.message && <p className="form-error">{errors.message}</p>}
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width:'100%', justifyContent:'center' }} disabled={sending}>
                    {sending ? '⏳ Sending…' : '📨 Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <div className="map-section container" style={{ marginBottom:40 }}>
        <div className="map-placeholder card">
          <div style={{ fontSize:'4rem' }}>🗺️</div>
          <h3>Find Us</h3>
          <p>12 Health Avenue, Nellore, Andhra Pradesh 524001</p>
          <a
            href="https://maps.google.com/?q=Nellore+Andhra+Pradesh"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
            style={{ marginTop:12 }}
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
