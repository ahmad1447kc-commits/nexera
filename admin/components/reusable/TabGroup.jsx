/**
 * Reusable TabGroup Component
 *
 * Tab switcher for organizing content into sections
 */

import React from 'react';

/**
 * @param {Object} props
 * @param {Array<{id: string, label: string}>} props.tabs - Array of tab objects
 * @param {string} props.activeTab - Currently active tab id
 * @param {function(string): void} props.onChange - Tab change handler
 * @param {string} [props.className] - Additional CSS classes
 */
const TabGroup = ({ tabs, activeTab, onChange, className = '' }) => {
  return (
    <div className={`inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-6 py-2 text-sm font-semibold rounded-md transition-all ${
            activeTab === tab.id
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default TabGroup;
