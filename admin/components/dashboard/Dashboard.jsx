"use client"

import React, { useState } from 'react';
import { useDashboardSummary } from '../../lib/hooks/useDashboardSummary';
import { useDashboardReports } from '../../lib/hooks/useDashboardReports';
import StatsCard from './StatsCard';
import ActivityChart from './ActivityChart';
import TopProducts from './TopProducts';

/**
 * Transform dashboard summary data into StatsCard props
 */
//sdsd
const transformSummaryToStatCards = (data) => {
  if (!data) return [];

  const formatValue = (key, value) => {
    if (key === 'total_revenue') return `$${value}`;
    return value;
  };

  const trendMap = {
    total_revenue: 'Revenue',
    total_orders: 'Orders',
    total_products: 'Products',
    total_users: 'Users',
  };

  return Object.entries(data).map(([key, stat]) => ({
    title: trendMap[key] || key,
    value: formatValue(key, stat.current),
    subValue: formatValue(key, stat.previous_7days),
    trend: `${stat.percentage_change}%`,
    isPositive: stat.is_increase,
  }));
};

/**
 * Transform multiple dashboard reports data for ActivityChart
 * Combines data from all 4 report types to show stats for each
 */
const transformAllReportsData = (distributorsData, serviceProvidersData, totalSalesData, totalOrdersData, activeType) => {
  // Calculate totals from each data source
  const distributorsTotal = distributorsData?.data?.reduce((sum, item) => sum + (item.count || 0), 0) || 0;
  const serviceProvidersTotal = serviceProvidersData?.data?.reduce((sum, item) => sum + (item.count || 0), 0) || 0;
  const totalSalesTotal = totalSalesData?.data?.reduce((sum, item) => sum + (item.count || 0), 0) || 0;
  const totalOrdersTotal = totalOrdersData?.data?.reduce((sum, item) => sum + (item.count || 0), 0) || 0;

  // Create stats with all values visible
  const stats = [
    { type: 'distributors', value: distributorsTotal },
    { type: 'service_providers', value: serviceProvidersTotal },
    { type: 'total_sales', value: `$${totalSalesTotal}` },
    { type: 'total_orders', value: totalOrdersTotal },
  ];

  // Get chart data for the active type
  let activeData = null;
  if (activeType === 'distributors') activeData = distributorsData;
  else if (activeType === 'service_providers') activeData = serviceProvidersData;
  else if (activeType === 'total_sales') activeData = totalSalesData;
  else if (activeType === 'total_orders') activeData = totalOrdersData;

  // Transform chart data - convert 'count' to 'value' for recharts
  const chartData = (activeData?.data || []).map(item => ({
    day: item.day,
    value: item.count || item.value || 0,
    date: item.date
  }));

  return { stats, chartData };
};

const Dashboard = () => {
  const [activeFilter, setActiveFilter] = useState('this_week');
  const [activeType, setActiveType] = useState('distributors');

  // Fetch dashboard summary data
  const { data: summaryData, isLoading: summaryLoading } = useDashboardSummary();

  // Fetch all 4 report types to show stats for each
  const { data: distributorsData, isLoading: distributorsLoading } = useDashboardReports({
    type: 'distributors',
    filter: activeFilter,
  });

  const { data: serviceProvidersData, isLoading: serviceProvidersLoading } = useDashboardReports({
    type: 'service_providers',
    filter: activeFilter,
  });

  const { data: totalSalesData, isLoading: totalSalesLoading } = useDashboardReports({
    type: 'total_sales',
    filter: activeFilter,
  });

  const { data: totalOrdersData, isLoading: totalOrdersLoading } = useDashboardReports({
    type: 'total_orders',
    filter: activeFilter,
  });

  const statCards = transformSummaryToStatCards(summaryData);
  const reportsLoading = distributorsLoading || serviceProvidersLoading || totalSalesLoading || totalOrdersLoading;
  const { stats, chartData } = transformAllReportsData(
    distributorsData,
    serviceProvidersData,
    totalSalesData,
    totalOrdersData,
    activeType
  );

  return (
    <div className="space-y-6">
      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryLoading
          ? Array(4).fill(null).map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm animate-pulse">
                <div className="h-4 bg-slate-200 rounded w-1/3 mb-4"></div>
                <div className="h-8 bg-slate-200 rounded w-1/2"></div>
              </div>
            ))
          : statCards.map((card, i) => (
              <StatsCard key={i} {...card} />
            ))}
      </div>

      {/* Activity Chart */}
      <ActivityChart
        chartData={chartData}
        stats={stats}
        activeFilter={activeFilter}
        activeType={activeType}
        onFilterChange={setActiveFilter}
        onTypeChange={setActiveType}
        loading={reportsLoading}
      />

      {/* Top Products Section */}
      <TopProducts />
    </div>
  );
};

export default Dashboard;
