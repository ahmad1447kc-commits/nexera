/**
 * Reusable OrderFilters Component
 *
 * Tab-based filter for order statuses
 */

import React from 'react';

/**
 * @param {Object} props
 * @param {string} props.activeFilter - Currently active filter
 * @param {function(string): void} props.onFilterChange - Filter change handler
 * @param {Array<{label: string, value: string, count?: number}>} props.filters - Filter options
 */
const OrderFilters = ({ activeFilter, onFilterChange, filters }) => {
  return (
    <div className="flex items-center gap-2 border-b border-slate-100 px-4">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeFilter === filter.value
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {filter.label}
          {filter.count !== undefined && (
            <span className="ml-1.5 text-xs opacity-75">({filter.count})</span>
          )}
        </button>
      ))}
    </div>
  );
};

export default OrderFilters;
