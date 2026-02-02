/**
 * Reusable SearchBar Component
 *
 * A search input with icon for filtering data
 */

import React from 'react';
import { Search } from 'lucide-react';

/**
 * @param {Object} props
 * @param {string} props.placeholder - Placeholder text for inputs
 * @param {string} props.value - Controlled input value
 * @param {function(string): void} props.onChange - Change handler
 * @param {string} [props.className] - Additional CSS classes
 */
const SearchBar = ({ placeholder = 'Search', value, onChange, className = '' }) => {
  return (
    <div className={`relative flex-1 max-w-sm ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black text-slate-400" size={18} />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-slate-200 border border-slate-900 rounded-lg py-2 pl-10 pr-4 text-sm text-black focus:ring-1 focus:ring-blue-100 outline-none"
      />
    </div>
  );
};

export default SearchBar;
