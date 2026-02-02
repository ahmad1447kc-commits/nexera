
import React from 'react';
const RulerDisplay = ({ value, maxValue, dose }) => {
  // value is the calculated units (e.g. 1.3 or 10)
  // maxValue is syringe units (30, 50, or 100)
  const renderTicks = () => {
    const ticks = [];
    for (let i = 0; i <= maxValue; i++) {
      const isMajor = i % 10 === 0;
      const isMedium = i % 5 === 0 && !isMajor;
      ticks.push(
        <div key={i} className="flex flex-col items-center flex-1">
          <div
            className={`bg-gray-800 ${isMajor ? 'h-8 w-0.5' : isMedium ? 'h-5 w-px' : 'h-3 w-px'}`}
          />
          {isMajor && (
            <span className="mt-2 text-[10px] md:text-xs font-bold text-gray-700">{i === 0 ? '' : i}</span>
          )}
        </div>
      );
    }
    return ticks;
  };

  const percentage = Math.min((value / maxValue) * 100, 100);

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl p-4 md:p-8 mt-10">
      <div className="mb-6">
        <h2 className="text-lg md:text-xl text-gray-800 font-medium">
          To have a dose of <span className="font-bold text-sky-600">{dose} mcg</span> pull the syringe to <span className="font-bold text-sky-600">{value.toFixed(1)}</span>
        </h2>
      </div>
      <div className="relative mt-8 mb-4">
        {/* Fill Highlight */}
        <div
          className="absolute top-0 left-0 h-8 bg-sky-400 transition-all duration-500 ease-out z-0"
          style={{ width: `${percentage}%`, opacity: 0.8 }}
        />
        {/* Ticks Container */}
        <div className="relative z-10 flex items-start w-full border-t-2 border-gray-800">
          {renderTicks()}
        </div>
      </div>
    </div>
  );
};

export default RulerDisplay;
