/**
 * StatCard.js — Animated statistic display card
 * Demonstrates: Props, useEffect for counting animation, useRef
 */
import React, { useEffect, useRef, useState } from 'react';
import './StatCard.css';

export default function StatCard({ value, label, icon }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  /* IntersectionObserver to trigger animation when in viewport */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`stat-card card ${visible ? 'visible' : ''}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
