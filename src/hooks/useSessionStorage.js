import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook — persists state in sessionStorage.
 * Data is cleared when the browser tab/session ends, preserving user privacy.
 *
 * @param {string} key - sessionStorage key
 * @param {*} initialValue - default value
 */
export const useSessionStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = sessionStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        sessionStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.warn(`SessionStorage error for key "${key}":`, error);
      }
    },
    [key, storedValue]
  );

  const removeValue = useCallback(() => {
    try {
      sessionStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.warn(`SessionStorage remove error for key "${key}":`, error);
    }
  }, [key, initialValue]);

  // Sync across tabs (same session)
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === key && e.storageArea === sessionStorage) {
        try {
          setStoredValue(e.newValue ? JSON.parse(e.newValue) : initialValue);
        } catch {
          setStoredValue(initialValue);
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
};
