/**
 * Manufacturer API
 *
 * API functions for manufacturer portal
 */

import apiClient from '@/lib/api/config';

/**
 * Get manufacturer orders
 * @param {Object} params - Query parameters
 * @param {number} params.page - Page number
 * @param {number} params.pageSize - Items per page
 * @param {string} params.order_status - Order status filter
 * @returns {Promise} API response with orders data
 */
export const getManufacturerOrders = async ({ page = 1, pageSize = 10, order_status = '' } = {}) => {
    const params = { page, page_size: pageSize };
    if (order_status) params.order_status = order_status;

    const response = await apiClient.get('/api/get-order-by-manufacturer/', { params });
    return response.data;
};

/**
 * Get manufacturer profile by ID
 * @param {number} id - Manufacturer ID
 * @returns {Promise} API response with manufacturer data
 */
export const getManufacturerProfile = async (id) => {
    const response = await apiClient.get('/api/manufacturer/', {
        params: { id }
    });
    return response.data;
};
