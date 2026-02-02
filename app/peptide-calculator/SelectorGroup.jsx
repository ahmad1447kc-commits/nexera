
'use client'
import React, { useState } from 'react';


const SelectorGroup = ({ label, options, unit, selectedValue, onSelect, icon }) => {
  const [isOther, setIsOther] = useState(false);
  const [customVal, setCustomVal] = useState('');
  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(customVal);
    if (!isNaN(val)) {
      onSelect(val);
      setIsOther(false);
    }
  };
  return (
    <div className="mb-8">
      <div className="flex items-center gap-4 mb-3">
        {icon && <img src={icon} alt="icon" className="w-12 h-16 object-contain rounded" />}
        <h3 className="font-semibold text-gray-800 text-sm md:text-base">{label}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => { onSelect(opt); setIsOther(false); }}
            className={`px-4 py-2 border rounded-md transition-all text-sm font-medium ${
              !isOther && selectedValue === opt
                ? 'border-sky-400 bg-sky-50 text-sky-700 ring-1 ring-sky-400'
                : 'border-gray-200 text-gray-600 hover:border-sky-200'
            }`}
          >
            {opt} {unit}
          </button>
        ))}
        <button
          onClick={() => setIsOther(true)}
          className={`px-4 py-2 border rounded-md text-sm font-medium transition-all ${
            isOther ? 'border-sky-400 bg-sky-50 text-sky-700 ring-1 ring-sky-400' : 'border-gray-200 text-gray-600'
          }`}
        >
          Other
        </button>
      </div>
      {isOther && (
        <form onSubmit={handleCustomSubmit} className="mt-3 flex gap-2 animate-in fade-in duration-300">
          <input
            type="number"
            value={customVal}
            onChange={(e) => setCustomVal(e.target.value)}
            placeholder={`Enter ${unit}`}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 w-32"
            autoFocus
          />
          <button type="submit" className="bg-sky-500 text-white px-4 py-2 rounded-md text-sm hover:bg-sky-600">Set</button>
        </form>
      )}
    </div>
  );
};

export default SelectorGroup;
