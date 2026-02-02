/**
 * Debounce Utility Function
 *
 * Delays the execution of a function until after a specified delay
 * has elapsed since the last time it was invoked.
 *
 * Use cases:
 * - Search input fields
 * - Window resize handlers
 * - Scroll event handlers
 * - Auto-save functionality
 *
 * @param {Function} func - The function to debounce
 * @param {number} delay - The delay in milliseconds (default: 300ms)
 * @returns {Function} - The debounced function
 *
 * @example
 * const debouncedSearch = debounce((query) => {
 *   console.log('Searching for:', query);
 * }, 500);
 *
 * debouncedSearch('test'); // Will execute after 500ms of no more calls
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;

  return function debounced(...args) {
    // Clear the previous timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    // Set a new timeout
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
};

// For default import
export default debounce;
