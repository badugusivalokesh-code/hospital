/**
 * AppContext.js
 * Global state management using useContext + useReducer.
 * Provides: toast notifications, current user/theme info.
 */
import React, { createContext, useContext, useReducer, useCallback } from 'react';

/* ── Initial State ───────────────────────────────────────── */
const initialState = {
  toasts: [],          // [{id, message, type}]
  user: {
    name: 'Dr. Admin',
    role: 'Administrator',
    avatar: '👨‍⚕️',
  },
};

/* ── Reducer ─────────────────────────────────────────────── */
function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload] };
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.payload) };
    case 'SET_USER':
      return { ...state, user: action.payload };
    default:
      return state;
  }
}

/* ── Context ─────────────────────────────────────────────── */
const AppContext = createContext(null);

/* ── Provider ────────────────────────────────────────────── */
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  /**
   * showToast — displays a temporary notification
   * @param {string} message
   * @param {'success'|'error'|'info'} type
   */
  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    dispatch({ type: 'ADD_TOAST', payload: { id, message, type } });
    // Auto-remove after 3 seconds
    setTimeout(() => dispatch({ type: 'REMOVE_TOAST', payload: id }), 3000);
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch, showToast }}>
      {children}
    </AppContext.Provider>
  );
}

/* ── Custom hook for consuming context ───────────────────── */
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
