/**
 * Request Stats Card Component
 * Displays summary statistics for pricing requests
 */

import React from 'react';

/**
 * @param {Object} props
 * @param {number} props.totalItems - Total number of items
 */
const RequestStatsCard = ({ totalItems }) => {
  return (
    <div className="flex items-center gap-8 bg-gradient-to-r from-blue-50 to-blue-100 px-6 py-4 rounded-lg border border-blue-200">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-slate-600">Total Items</span>
        <span className="text-2xl font-bold text-slate-900">{totalItems}</span>
      </div>
    </div>
  );
};

export default RequestStatsCard;
