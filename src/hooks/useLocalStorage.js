/**
 * useLocalStorage.js — Persist state in localStorage
 * Demonstrates: custom hook, useState with initialiser function
 */
import { useState } from 'react';

export function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  const setStored = (val) => {
    try {
      const toStore = typeof val === 'function' ? val(value) : val;
      localStorage.setItem(key, JSON.stringify(toStore));
      setValue(toStore);
    } catch (e) {
      console.error('useLocalStorage error:', e);
    }
  };

  return [value, setStored];
}
