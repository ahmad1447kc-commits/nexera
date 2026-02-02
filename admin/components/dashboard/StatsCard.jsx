"use client"

import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

/**
 * @typedef {import('../../types').StatData} StatData
 */

const StatCard = ({ title, value, subValue, trend, trendValue, isPositive = true }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex flex-col gap-1">
        <h4 className="text-sm font-medium text-slate-500">{title}</h4>
        <p className="text-xs text-slate-400">Till this day</p>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-slate-900">{value}</span>
          <div className="flex items-center gap-1 text-[13px] font-semibold text-teal-500">
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {trendValue} <span className={isPositive ? "text-teal-500" : "text-red-500"}>
              {isPositive ? "↑" : "↓"} {trend}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-2 text-xs text-slate-400 font-medium">
        Previous 7days <span className="text-blue-500">{subValue}</span>
      </p>
    </div>
  );
};

export default StatCard;
