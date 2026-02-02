/**
 * Order API
 *
 * This file contains all order-related API functions
 */

import apiClient from './config';

/**
 * Create a new order
 * @param {Object} orderData - Order data
 * @returns {Promise} API response with order details
 */
export const createOrder = async (orderData) => {
  try {
    const response = await apiClient.post('/api/order/', orderData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get order by ID
 * @param {number} orderId - Order ID
 * @returns {Promise} API response with order details
 */
export const getOrder = async (orderId) => {
  try {
    const response = await apiClient.get(`/api/order/${orderId}/`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all orders with filters
 * @param {Object} filters - Filter parameters
 * @param {number} filters.sale_agent_id - Sales agent ID
 * @param {number} filters.service_provider_id - Service provider ID
 * @param {number} filters.independent_service_provider_id - Independent service provider ID
 * @param {boolean} filters.behalf - Whether order was placed on behalf
 * @param {number} filters.page - Page number (default: 1)
 * @param {number} filters.page_size - Page size (default: 10)
 * @returns {Promise} API response with list of orders
 */
export const getOrders = async (filters = {}) => {
  try {
    // Build query params
    const params = new URLSearchParams();

    if (filters.sale_agent_id) {
      params.append('sale_agent_id', filters.sale_agent_id);
    }

    if (filters.service_provider_id) {
      params.append('service_provider_id', filters.service_provider_id);
    }

    if (filters.independent_service_provider_id) {
      params.append('independent_service_provider_id', filters.independent_service_provider_id);
    }

    if (filters.behalf !== undefined) {
      params.append('behalf', filters.behalf);
    }

    params.append('page', filters.page || 1);
    params.append('page_size', filters.page_size || 10);

    const response = await apiClient.get(`/api/order/?${params.toString()}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Authorize payment for an order
 * @param {Object} paymentData - Payment authorization data
 * @param {number} paymentData.order_id - Order ID
 * @param {string} paymentData.card_number - Card number (plain digits)
 * @param {string} paymentData.expiry_date - Expiry date (MMYY format)
 * @param {string} paymentData.cvv - CVV code
 * @returns {Promise} API response with payment authorization details
 */
export const authorizePayment = async (paymentData) => {
  try {
    const response = await apiClient.post('/api/order-authorize-payment/', paymentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Authorize payment for an on-behalf order
 * @param {Object} paymentData - Payment authorization data
 * @param {number} paymentData.order_id - Order ID
 * @param {string} paymentData.card_number - Card number (plain digits)
 * @param {string} paymentData.expiry_date - Expiry date (MMYY format)
 * @param {string} paymentData.cvv - CVV code
 * @returns {Promise} API response with payment authorization details
 */
export const authorizeOnBehalfPayment = async (paymentData) => {
  try {
    const response = await apiClient.post('/api/order-on-behalf-authorize-payment/', paymentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update order status
 * @param {number} orderId - Order ID
 * @param {string} status - New status (in_progress, shipped, delivered)
 * @param {string} tracking_id - Optional tracking ID for shipped orders
 * @returns {Promise} API response with updated order details
 */
export const updateOrderStatus = async ({ orderId, status, tracking_id }) => {
  try {
    const payload = {
      order_id: orderId,
      status: status
    };

    if (tracking_id) {
      payload.tracking_id = tracking_id;
    }

    const response = await apiClient.post('/apis/update-order-status/', payload);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update on-behalf order status
 * @param {number} orderId - Order ID
 * @param {string} status - New status (in_progress, shipped, delivered)
 * @param {string} tracking_id - Optional tracking ID for shipped orders
 * @returns {Promise} API response with updated order details
 */
export const updateOnBehalfOrderStatus = async ({ orderId, status, tracking_id }) => {
  try {
    const payload = {
      order_id: orderId,
      status: status
    };

    if (tracking_id) {
      payload.tracking_id = tracking_id;
    }

    const response = await apiClient.post('/apis/update-order-on-behalf-status/', payload);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get admin on-behalf orders
 * @param {Object} params - Query parameters
 * @param {number} params.admin_id - Admin ID
 * @param {number} params.page - Page number
 * @param {number} params.page_size - Page size
 * @returns {Promise} API response with list of orders
 */
export const getAdminOnBehalfOrders = async ({ admin_id, page = 1, page_size = 10 }) => {
  try {
    const response = await apiClient.get(`/api/admin-on-behalf-orders/?admin_id=${admin_id}&page=${page}&page_size=${page_size}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get ISP orders (My Orders / On Behalf)
 * @param {Object} params - Query parameters
 * @param {number} params.isp_id - ISP ID
 * @param {boolean} params.behalf - Whether order was placed on behalf
 * @param {number} params.page - Page number
 * @param {number} params.page_size - Page size
 * @returns {Promise} API response with list of orders
 */
export const getISPOrders = async ({ isp_id, behalf, page = 1, page_size = 10 }) => {
  try {
    const response = await apiClient.get(`/api/isp-orders/?isp_id=${isp_id}&behalf=${behalf}&page=${page}&page_size=${page_size}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
