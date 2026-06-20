/**
 * Navbar.js — Responsive navigation with active link highlighting.
 * Uses: useRef (hamburger menu), useState (mobile open/close), NavLink
 */
import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen]     = useState(false);   // mobile menu state
  const menuRef             = useRef(null);       // ref to detect outside click
  const { state }           = useApp();

  /* Close menu when clicking outside */
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navLinks = [
    { to: '/',            label: 'Home',         end: true },
    { to: '/services',    label: 'Services'              },
    { to: '/doctors',     label: 'Doctors'               },
    { to: '/appointments',label: 'Appointments'          },
    { to: '/about',       label: 'About'                 },
    { to: '/contact',     label: 'Contact'               },
  ];

  return (
    <nav className="navbar" ref={menuRef}>
      <div className="navbar-inner container">
        {/* Brand */}
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">⚕</span>
          <span className="brand-name">Medi<em>Care</em></span>
        </Link>

        {/* Desktop links */}
        <ul className={`navbar-links ${open ? 'open' : ''}`}>
          {navLinks.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* User pill + hamburger */}
        <div className="navbar-right">
          <div className="user-pill">
            <span>{state.user.avatar}</span>
            <span className="hide-mobile">{state.user.name}</span>
          </div>
          <button
            className={`hamburger ${open ? 'open' : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
