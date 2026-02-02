"use client"

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MoreVertical } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#003366] text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-xl relative">
        <div className="text-[10px] text-slate-300 mb-0.5">{label}</div>
        <div>{payload[0].value}</div>
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#003366] rotate-45"></div>
      </div>
    );
  }
  return null;
};

const ActivityChart = ({
  chartData = [],
  stats = [],
  activeFilter = 'this_week',
  activeType = 'distributors',
  onFilterChange,
  onTypeChange,
  loading = false
}) => {
  const reportTypes = [
    { value: 'distributors', label: 'Distributor' },
    { value: 'service_providers', label: 'Service Providers' },
    // { value: 'total_sales', label: 'Total Sales' },
    { value: 'total_orders', label: 'Total Orders' },
  ];

  const filters = [
    { value: 'this_week', label: 'This week' },
    { value: 'last_week', label: 'Last week' },
  ];

  const handleFilterClick = (filter) => {
    if (onFilterChange && filter !== activeFilter) {
      onFilterChange(filter);
    }
  };

  const handleTypeClick = (type) => {
    if (onTypeChange && type !== activeType) {
      onTypeChange(type);
    }
  };

  const getActiveStatValue = () => {
    const stat = stats.find(s => s.type === activeType);
    return stat ? stat.value : '0';
  };

  // Fallback empty chart data - shows chart with zeros when no data
  const emptyChartData = [
    { day: 'Mon', value: 0 },
    { day: 'Tue', value: 0 },
    { day: 'Wed', value: 0 },
    { day: 'Thu', value: 0 },
    { day: 'Fri', value: 0 },
    { day: 'Sat', value: 0 },
    { day: 'Sun', value: 0 },
  ];

  // Use actual chartData if available, otherwise use fallback
  const displayChartData = chartData && chartData.length > 0 ? chartData : emptyChartData;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm col-span-1 lg:col-span-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Report for {filters.find(f => f.value === activeFilter)?.label || 'this week'}</h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-slate-50 p-1 rounded-lg flex items-center border border-slate-100">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => handleFilterClick(filter.value)}
                className={`px-4 py-1.5 text-xs font-bold rounded-md hover:cursor-pointer border transition-all ${
                  activeFilter === filter.value
                    ? 'bg-white text-slate-900 shadow-sm border-slate-200'
                    : 'font-medium text-slate-400 hover:text-slate-600 border-transparent'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          {/* <button className="p-1.5 text-slate-400 hover:bg-slate-50 rounded-lg">
            <MoreVertical size={20} />
          </button> */}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 pb-8 border-b border-slate-50">
        {reportTypes.map((type, i) => (
          <div
            key={type.value}
            onClick={() => handleTypeClick(type.value)}
            className={`flex flex-col gap-1 cursor-pointer transition-all ${
              activeType === type.value ? 'border-b-2 border-blue-900 pb-2' : ''
            }`}
          >
            <span className="text-2xl font-bold text-slate-900">
              {loading ? '...' : (activeType === type.value ? getActiveStatValue() : stats.find(s => s.type === type.value)?.value || '0')}
            </span>
            <span className={`text-xs font-medium ${activeType === type.value ? 'text-blue-900' : 'text-slate-400'}`}>
              {type.label}
            </span>
          </div>
        ))}
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={displayChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0891b2" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#0891b2" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#003366', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#003366"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorValue)"
              activeDot={{ r: 6, strokeWidth: 0, fill: '#003366' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ActivityChart;
