/**
 * Appointments.js — Full CRUD for appointments
 * Demonstrates: useState, useEffect, useReducer (via context),
 *               form validation, useSearchParams, useLocalStorage,
 *               conditional rendering, list rendering, CRUD operations
 */
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DOCTORS, TIME_SLOTS, genId, fmtDate } from '../utils/data';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useApp } from '../context/AppContext';
import './Appointments.css';

/* ── Initial form state ──────────────────────────────────── */
const EMPTY_FORM = {
  patientName: '',
  phone: '',
  email: '',
  doctorId: '',
  date: '',
  time: '',
  reason: '',
};

/* ── Simple validator ────────────────────────────────────── */
function validate(form) {
  const errors = {};
  if (!form.patientName.trim())      errors.patientName = 'Patient name is required';
  if (!/^\d{10}$/.test(form.phone))  errors.phone       = 'Enter a valid 10-digit phone';
  if (!/\S+@\S+\.\S+/.test(form.email)) errors.email   = 'Enter a valid email';
  if (!form.doctorId)                errors.doctorId    = 'Select a doctor';
  if (!form.date)                    errors.date        = 'Select a date';
  if (!form.time)                    errors.time        = 'Select a time slot';
  if (!form.reason.trim())           errors.reason      = 'Describe your reason for visit';
  return errors;
}

/* ── Status badge helper ─────────────────────────────────── */
const statusBadge = { Scheduled: 'badge-blue', Completed: 'badge-teal', Cancelled: 'badge-coral' };

export default function Appointments() {
  const { showToast }                       = useApp();
  const [appointments, setAppointments]     = useLocalStorage('medicare_appointments', []);
  const [form, setForm]                     = useState(EMPTY_FORM);
  const [errors, setErrors]                 = useState({});
  const [editId, setEditId]                 = useState(null);   // null = creating new
  const [tab, setTab]                       = useState('list'); // 'list' | 'form'
  const [searchParams]                      = useSearchParams();

  /* Pre-fill doctorId from URL param (e.g. from doctor profile) */
  useEffect(() => {
    const doctorId = searchParams.get('doctorId');
    if (doctorId) {
      setForm(f => ({ ...f, doctorId }));
      setTab('form');
    }
  }, [searchParams]);

  /* Handle form field changes */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    // Clear field-level error on change
    if (errors[name]) setErrors(err => ({ ...err, [name]: '' }));
  };

  /* Create or Update appointment */
  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const doctor = DOCTORS.find(d => d.id === parseInt(form.doctorId));

    if (editId) {
      // UPDATE existing
      setAppointments(prev =>
        prev.map(a => a.id === editId ? { ...a, ...form, doctorName: doctor?.name } : a)
      );
      showToast('Appointment updated!', 'success');
    } else {
      // CREATE new
      const newAppt = {
        ...form,
        id: genId(),
        status: 'Scheduled',
        createdAt: new Date().toISOString(),
        doctorName: doctor?.name,
        doctorAvatar: doctor?.avatar,
      };
      setAppointments(prev => [newAppt, ...prev]);
      showToast('Appointment booked!', 'success');
    }

    setForm(EMPTY_FORM);
    setEditId(null);
    setErrors({});
    setTab('list');
  };

  /* Load appointment into form for editing */
  const handleEdit = (appt) => {
    setForm({
      patientName: appt.patientName,
      phone:       appt.phone,
      email:       appt.email,
      doctorId:    appt.doctorId,
      date:        appt.date,
      time:        appt.time,
      reason:      appt.reason,
    });
    setEditId(appt.id);
    setTab('form');
  };

  /* Delete appointment */
  const handleDelete = (id) => {
    if (!window.confirm('Delete this appointment?')) return;
    setAppointments(prev => prev.filter(a => a.id !== id));
    showToast('Appointment removed.', 'error');
  };

  /* Change status */
  const handleStatus = (id, status) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    showToast(`Status set to "${status}"`, 'info');
  };

  const cancelForm = () => {
    setForm(EMPTY_FORM);
    setEditId(null);
    setErrors({});
    setTab('list');
  };

  /* Today's date as minimum selectable */
  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      {/* Page hero */}
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-tag">Scheduling</p>
          <h1>Appointments</h1>
          <p>Book, manage, and track your hospital visits — all in one place.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">

          {/* Tab switcher */}
          <div className="appt-tabs">
            <button className={`tab-btn ${tab === 'list' ? 'active' : ''}`} onClick={() => setTab('list')}>
              📋 All Appointments ({appointments.length})
            </button>
            <button className={`tab-btn ${tab === 'form' ? 'active' : ''}`} onClick={() => { cancelForm(); setTab('form'); }}>
              ➕ {editId ? 'Edit Appointment' : 'New Appointment'}
            </button>
          </div>

          {/* ── LIST TAB ── */}
          {tab === 'list' && (
            appointments.length === 0 ? (
              <div className="empty-state">
                <div className="icon">📅</div>
                <h3>No appointments yet</h3>
                <p>Book your first appointment below.</p>
                <button onClick={() => setTab('form')} className="btn btn-primary" style={{ marginTop: 16 }}>
                  Book Now
                </button>
              </div>
            ) : (
              <div className="table-wrap card" style={{ padding: 0 }}>
                <table>
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Date & Time</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map(appt => (
                      <tr key={appt.id}>
                        <td>
                          <strong>{appt.patientName}</strong>
                          <div style={{ fontSize: '.78rem', color: 'var(--grey-400)' }}>{appt.phone}</div>
                        </td>
                        <td>
                          <span>{appt.doctorAvatar} </span>
                          <span>{appt.doctorName}</span>
                        </td>
                        <td>
                          <div>{fmtDate(appt.date)}</div>
                          <div style={{ fontSize: '.8rem', color: 'var(--grey-400)' }}>{appt.time}</div>
                        </td>
                        <td>
                          <span className={`badge ${statusBadge[appt.status] || 'badge-blue'}`}>
                            {appt.status}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            <button className="btn btn-outline btn-sm" onClick={() => handleEdit(appt)}>Edit</button>
                            <button className="btn btn-danger btn-sm"  onClick={() => handleDelete(appt.id)}>Delete</button>
                            {appt.status === 'Scheduled' && (
                              <>
                                <button className="btn btn-teal btn-sm" onClick={() => handleStatus(appt.id, 'Completed')}>Complete</button>
                                <button className="btn btn-sm" style={{ background: 'var(--amber)', color: 'white' }} onClick={() => handleStatus(appt.id, 'Cancelled')}>Cancel</button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}

          {/* ── FORM TAB ── */}
          {tab === 'form' && (
            <div className="appt-form-wrap card">
              <h2 style={{ marginBottom: 28 }}>{editId ? '✏️ Edit Appointment' : '📅 Book New Appointment'}</h2>

              <form onSubmit={handleSubmit} className="appt-form" noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Patient Name *</label>
                    <input name="patientName" value={form.patientName} onChange={handleChange}
                      className={`form-input ${errors.patientName ? 'error' : ''}`} placeholder="Full name" />
                    {errors.patientName && <p className="form-error">{errors.patientName}</p>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone *</label>
                    <input name="phone" value={form.phone} onChange={handleChange}
                      className={`form-input ${errors.phone ? 'error' : ''}`} placeholder="10-digit mobile" maxLength={10} />
                    {errors.phone && <p className="form-error">{errors.phone}</p>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Email *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange}
                      className={`form-input ${errors.email ? 'error' : ''}`} placeholder="you@example.com" />
                    {errors.email && <p className="form-error">{errors.email}</p>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Select Doctor *</label>
                    <select name="doctorId" value={form.doctorId} onChange={handleChange}
                      className={`form-select ${errors.doctorId ? 'error' : ''}`}>
                      <option value="">-- Choose a doctor --</option>
                      {DOCTORS.filter(d => d.available).map(d => (
                        <option key={d.id} value={d.id}>{d.avatar} {d.name} ({d.specialty})</option>
                      ))}
                    </select>
                    {errors.doctorId && <p className="form-error">{errors.doctorId}</p>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Appointment Date *</label>
                    <input type="date" name="date" value={form.date} min={today} onChange={handleChange}
                      className={`form-input ${errors.date ? 'error' : ''}`} />
                    {errors.date && <p className="form-error">{errors.date}</p>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Time Slot *</label>
                    <select name="time" value={form.time} onChange={handleChange}
                      className={`form-select ${errors.time ? 'error' : ''}`}>
                      <option value="">-- Select time --</option>
                      {TIME_SLOTS.map(t => <option key={t}>{t}</option>)}
                    </select>
                    {errors.time && <p className="form-error">{errors.time}</p>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Reason for Visit *</label>
                  <textarea name="reason" value={form.reason} onChange={handleChange}
                    className={`form-textarea ${errors.reason ? 'error' : ''}`}
                    placeholder="Describe your symptoms or reason for the appointment" />
                  {errors.reason && <p className="form-error">{errors.reason}</p>}
                </div>

                <div className="form-actions">
                  <button type="button" className="btn btn-outline" onClick={cancelForm}>Cancel</button>
                  <button type="submit" className="btn btn-primary">
                    {editId ? '💾 Update Appointment' : '📅 Book Appointment'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
