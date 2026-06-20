/**
 * Doctors.js — Doctor listing with search + specialty filter
 * Demonstrates: useState, useEffect, useDebounce custom hook,
 *               useSearchParams, list rendering, conditional rendering
 */
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';
import { DOCTORS } from '../utils/data';
import { useDebounce } from '../hooks/useDebounce';
import { useApp } from '../context/AppContext';
import './Doctors.css';

// All unique specialties for the filter
const SPECIALTIES = ['All', ...new Set(DOCTORS.map(d => d.specialty))];

export default function Doctors() {
  const { showToast }            = useApp();
  const [searchParams, setSearchParams] = useSearchParams(); // URL-based filters

  // Read initial state from URL params
  const [query,     setQuery]     = useState(searchParams.get('q') || '');
  const [specialty, setSpecialty] = useState(searchParams.get('specialty') || 'All');
  const [available, setAvailable] = useState(searchParams.get('available') === 'true');

  // Debounced search — avoids filtering on every keystroke
  const debouncedQuery = useDebounce(query, 300);

  /* Sync filters → URL search params */
  useEffect(() => {
    const params = {};
    if (debouncedQuery) params.q = debouncedQuery;
    if (specialty !== 'All') params.specialty = specialty;
    if (available) params.available = 'true';
    setSearchParams(params);
  }, [debouncedQuery, specialty, available, setSearchParams]);

  /* Filter doctors */
  const filtered = DOCTORS.filter(doc => {
    const matchName = doc.name.toLowerCase().includes(debouncedQuery.toLowerCase());
    const matchSpec = specialty === 'All' || doc.specialty === specialty;
    const matchAvail = !available || doc.available;
    return matchName && matchSpec && matchAvail;
  });

  return (
    <div>
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-tag">Expert Physicians</p>
          <h1>Our Specialist Doctors</h1>
          <p>Board-certified physicians across every major specialty.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">

          {/* Filters */}
          <div className="doctors-filters card">
            <input
              type="text"
              placeholder="Search by name…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="form-input"
            />

            <select
              value={specialty}
              onChange={e => setSpecialty(e.target.value)}
              className="form-select"
            >
              {SPECIALTIES.map(s => <option key={s}>{s}</option>)}
            </select>

            <label className="avail-toggle">
              <input
                type="checkbox"
                checked={available}
                onChange={e => setAvailable(e.target.checked)}
              />
              <span>Available only</span>
            </label>

            <button
              className="btn btn-outline btn-sm"
              onClick={() => { setQuery(''); setSpecialty('All'); setAvailable(false); }}
            >
              Clear
            </button>
          </div>

          {/* Result count */}
          <p className="result-count">
            Showing <strong>{filtered.length}</strong> of {DOCTORS.length} doctors
          </p>

          {/* Doctor grid or empty state */}
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🔍</div>
              <h3>No doctors match your filters</h3>
              <p>Try adjusting the specialty or search term.</p>
            </div>
          ) : (
            <div className="doctors-grid-page">
              {filtered.map(doc => (
                <DoctorCard
                  key={doc.id}
                  doctor={doc}
                  onBook={() => showToast(`Booking ${doc.name}…`, 'info')}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
