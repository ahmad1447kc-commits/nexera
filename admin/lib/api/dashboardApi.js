/**
 * Dashboard API
 * API calls for dashboard functionality including stats and reports
 */

import apiClient from '@/lib/api/config';

// ============================================
// DASHBOARD SUMMARY
// ============================================

/**
 * Get dashboard summary statistics
 * @returns {Promise} API response with dashboard stats
 */
export const getDashboardSummary = async () => {
  const response = await apiClient.get('/apis/dashboard-summary/');
  return response.data;
};

// ============================================
// DASHBOARD REPORTS
// ============================================

/**
 * Get dashboard reports with type and filter parameters
 * @param {Object} params
 * @param {string} params.type - Type of report (distributors, service_providers, total_orders, total_sales)
 * @param {string} params.filter - Time filter (this_week, last_week, this_month, last_month, etc.)
 * @returns {Promise} API response with report data
 */
export const getDashboardReports = async ({ type = 'distributors', filter = 'this_week' } = {}) => {
  const response = await apiClient.get('/apis/dashboard-reports/', {
    params: { type, filter },
  });
  return response.data;
};

/**
 * Get distributors report
 * @param {string} filter - Time filter
 * @returns {Promise} API response
 */
export const getDistributorsReport = async (filter = 'this_week') => {
  return getDashboardReports({ type: 'distributors', filter });
};

/**
 * Get service providers report
 * @param {string} filter - Time filter
 * @returns {Promise} API response
 */
export const getServiceProvidersReport = async (filter = 'this_week') => {
  return getDashboardReports({ type: 'service_providers', filter });
};

/**
 * Get total orders report
 * @param {string} filter - Time filter
 * @returns {Promise} API response
 */
export const getTotalOrdersReport = async (filter = 'this_week') => {
  return getDashboardReports({ type: 'total_orders', filter });
};

/**
 * Get total sales report
 * @param {string} filter - Time filter
 * @returns {Promise} API response
 */
export const getTotalSalesReport = async (filter = 'this_week') => {
  return getDashboardReports({ type: 'total_sales', filter });
};

// ============================================
// TOP SELLING PRODUCTS
// ============================================

/**
 * Get top selling products with filter parameter
 * @param {Object} params
 * @param {string} params.filter - Time filter (all, week, month, year)
 * @returns {Promise} API response with top selling products
 */
export const getTopSellingProducts = async ({ filter = 'week' } = {}) => {
  const response = await apiClient.get('/apis/top-selling-products/', {
    params: { filter },
  });
  return response.data;
};

// ============================================
// DASHBOARD UTILITIES
// ============================================

/**
 * Get available time filters for dashboard reports
 * @returns {Array} Array of available filter options
 */
export const getAvailableFilters = () => [
  { value: 'this_week', label: 'This Week' },
  { value: 'last_week', label: 'Last Week' },
  { value: 'this_month', label: 'This Month' },
  { value: 'last_month', label: 'Last Month' },
  { value: 'this_year', label: 'This Year' },
  { value: 'last_year', label: 'Last Year' },
];

/**
 * Get available report types for dashboard
 * @returns {Array} Array of available report type options
 */
export const getAvailableReportTypes = () => [
  { value: 'distributors', label: 'Distributors' },
  { value: 'service_providers', label: 'Service Providers' },
  { value: 'total_orders', label: 'Total Orders' },
  { value: 'total_sales', label: 'Total Sales' },
];