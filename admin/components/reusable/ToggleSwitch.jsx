/**
 * Reusable ToggleSwitch Component
 *
 * Professional toggle switch for boolean states
 */

import React from 'react';

/**
 * @param {Object} props
 * @param {boolean} props.checked - Toggle state
 * @param {function(boolean): void} props.onChange - Change handler
 * @param {boolean} [props.disabled] - Disabled state
 * @param {string} [props.label] - Optional label
 * @param {string} [props.className] - Additional CSS classes
 */
const ToggleSwitch = ({
  checked,
  onChange,
  disabled = false,
  label,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex items-center h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 ${
          checked
            ? 'bg-emerald-500 focus:ring-emerald-500'
            : 'bg-slate-300 focus:ring-slate-300'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
      {label && (
        <span className={`text-sm font-medium ${disabled ? 'text-slate-400' : 'text-slate-700'}`}>
          {label}
        </span>
      )}
    </div>
  );
};

export default ToggleSwitch;
