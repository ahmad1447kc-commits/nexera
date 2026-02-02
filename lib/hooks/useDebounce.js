/**
 * React Hook for Debouncing Values
 *
 * Returns a debounced version of the value that only updates
 * after the specified delay has passed without changes.
 *
 * This is useful for expensive operations like API calls
 * that should only happen after the user stops typing.
 */

import { useState, useEffect } from 'react';

/**
 * useDebounce Hook
 *
 * @param {any} value - The value to debounce
 * @param {number} delay - The delay in milliseconds (default: 500ms)
 * @returns {any} - The debounced value
 *
 * @example
 * const [searchQuery, setSearchQuery] = useState('');
 * const debouncedQuery = useDebounce(searchQuery, 500);
 *
 * useEffect(() => {
 *   if (debouncedQuery) {
 *     // Make API call with debouncedQuery
 *     fetchResults(debouncedQuery);
 *   }
 * }, [debouncedQuery]);
 */
export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set up the timeout to update the debounced value
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function: clear timeout if value changes or component unmounts
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
