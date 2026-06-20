/**
 * useDebounce.js — Debounce a rapidly changing value
 * Useful for search inputs to limit API calls
 */
import { useState, useEffect } from 'react';

export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler); // cleanup on next render
  }, [value, delay]);

  return debouncedValue;
}
