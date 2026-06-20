/**
 * Toast.js — Notification toasts rendered from context state.
 * Demonstrates: useContext, list rendering, conditional rendering
 */
import React from 'react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { state, dispatch } = useApp();

  // No toasts → render nothing
  if (!state.toasts.length) return null;

  return (
    <div className="toast-container">
      {state.toasts.map(t => (
        <div
          key={t.id}
          className={`toast toast-${t.type}`}
          onClick={() => dispatch({ type: 'REMOVE_TOAST', payload: t.id })}
        >
          {t.type === 'success' && '✅ '}
          {t.type === 'error'   && '❌ '}
          {t.type === 'info'    && 'ℹ️ '}
          {t.message}
        </div>
      ))}
    </div>
  );
}
