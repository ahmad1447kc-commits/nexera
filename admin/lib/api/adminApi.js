/**
 * Admin API
 * All API calls for admin panel
 */

import apiClient, { API_ENDPOINTS } from '@/lib/api/config';
import {
  getSalesAgentsWithRequests,
  getProductRequests,
  approveProductRequest,
  disapproveProductRequest,
  updateProductRequestApproval,
} from '@/lib/api/specialPricingApi';

// ============================================
// AUTHENTICATION
// ============================================

/**
 * Admin login
 * @param {Object} credentials
 * @param {string} credentials.email
 * @param {string} credentials.password
 * @returns {Promise} API response with token and user data
 */
export const adminLogin = async (credentials) => {
  const response = await apiClient.post('/api/admin/login/', credentials);
  return response.data;
};

/**
 * Admin logout
 * @returns {Promise} API response
 */
export const adminLogout = async () => {
  const response = await apiClient.post('/api/admin/logout/');
  return response.data;
};

/**F
 * Change password
 * @param {Object} data
 * @param {number} data.user_id
 * @param {string} data.old_password
 * @param {string} data.new_password
 * @param {string} token - Authorization token
 * @returns {Promise} API response
 */
export const changePassword = async (data, token) => {
  const response = await apiClient.post('/api/change-password/', data, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return response.data;
};

// ============================================
// DASHBOARD STATS
// ============================================

/**
 * Get dashboard statistics
 * @returns {Promise} API response with dashboard stats
 */
export const getDashboardStats = async () => {
  // Get user data from localStorage
  const userStr = localStorage.getItem('admin_user');
  let userId = null;

  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      userId = user.id;
    } catch (e) {
      console.error('Error parsing admin user data:', e);
    }
  }

  const response = await apiClient.get(API_ENDPOINTS.ADMIN.DASHBOARD_STATS, {
    params: { user_id: userId }
  });
  return response.data;
};

// ============================================
// USERS & AGENTS
// ============================================

/**
 * Get all sales agents
 * @param {Object} params
 * @param {number} [params.page]
 * @param {number} [params.pageSize]
 * @param {string} [params.search]
 * @returns {Promise} API response with agents list
 */
export const getSalesAgents = async ({ page = 1, pageSize = 10, search = '' } = {}) => {
  const response = await apiClient.get('/api/admin/sale-agent/', {
    params: { page, page_size: pageSize, search },
  });
  return response.data;
};

/**
 * Get all service providers
 * @param {Object} params
 * @param {number} [params.page]
 * @param {number} [params.pageSize]
 * @param {string} [params.search]
 * @returns {Promise} API response with service providers list
 */
export const getServiceProviders = async ({ page = 1, pageSize = 10, search = '' } = {}) => {
  const response = await apiClient.get('/api/admin/service-providers/', {
    params: { page, page_size: pageSize, search },
  });
  return response.data;
};

/**
 * Approve a user (sales agent or service provider)
 * @param {number} userId
 * @param {string} userType - 'agent' or 'provider'
 * @returns {Promise} API response
 */
export const approveUser = async (userId, userType) => {
  const response = await apiClient.post(`/api/admin/${userType}s/${userId}/approve/`);
  return response.data;
};

/**
 * Disapprove a user (sales agent or service provider)
 * @param {number} userId
 * @param {string} userType - 'agent' or 'provider'
 * @returns {Promise} API response
 */
export const disapproveUser = async (userId, userType) => {
  const response = await apiClient.post(`/api/admin/${userType}s/${userId}/disapprove/`);
  return response.data;
};

/**
 * Delete a user
 * @param {number} userId
 * @param {string} userType - 'agent' or 'provider'
 * @returns {Promise} API response
 */
export const deleteUser = async (userId, userType) => {
  const response = await apiClient.delete(`/api/admin/${userType}s/${userId}/`);
  return response.data;
};

/**
 * Assign an ISP to a Sales Agent
 * @param {number} saleAgentId - Sales Agent ID
 * @param {number} serviceProviderId - ISP ID
 * @returns {Promise} API response
 */
export const assignISPToAgent = async (saleAgentId, serviceProviderId) => {
  const response = await apiClient.post('/api/assign-isp-to-agent/', {
    sale_agent_id: saleAgentId,
    service_provider_id: serviceProviderId
  });
  return response.data;
};

// ============================================
// PRODUCTS
// ============================================

/**
 * Get all products (admin view)
 * @param {Object} params
 * @param {number} [params.page]
 * @param {number} [params.pageSize]
 * @param {number} [params.categoryId]
 * @param {string} [params.search]
 * @returns {Promise} API response with products list
 */
export const getAdminProducts = async ({ page = 1, pageSize = 20, categoryId = null, search = '' } = {}) => {
  const response = await apiClient.get('/api/admin/products/', {
    params: {
      page,
      page_size: pageSize,
      category_id: categoryId,
      search,
    },
  });
  return response.data;
};

/**
 * Create a new product
 * @param {Object} productData
 * @returns {Promise} API response
 */
export const createProduct = async (productData) => {
  const response = await apiClient.post('/api/admin/products/', productData);
  return response.data;
};

/**
 * Update a product
 * @param {number} productId
 * @param {Object} productData
 * @returns {Promise} API response
 */
export const updateProduct = async (productId, productData) => {
  const response = await apiClient.put(`/api/admin/products/${productId}/`, productData);
  return response.data;
};

/**
 * Delete a product
 * @param {number} productId
 * @returns {Promise} API response
 */
export const deleteProduct = async (productId) => {
  const response = await apiClient.delete(`/api/admin/products/${productId}/`);
  return response.data;
};

/**
 * Delete a product image
 * @param {Object} data
 * @param {number} data.product_id
 * @param {number} data.product_image_id
 * @returns {Promise} API response
 */
export const deleteProductImage = async ({ product_id, product_image_id }) => {
  const response = await apiClient.delete('/api/product-image-delete/', {
    data: {
      product_id,
      product_image_id
    }
  });
  return response.data;
};

// ============================================
// CATEGORIES
// ============================================

/**
 * Get all categories (admin view)
 * @param {Object} params
 * @param {string} [params.search]
 * @returns {Promise} API response with categories list
 */
export const getAdminCategories = async ({ search = '' } = {}) => {
  const response = await apiClient.get('/api/admin/categories/', {
    params: { search },
  });
  return response.data;
};

/**
 * Create a new category
 * @param {Object} categoryData
 * @returns {Promise} API response
 */
export const createCategory = async (categoryData) => {
  const response = await apiClient.post('/api/admin/categories/', categoryData);
  return response.data;
};

/**
 * Update a category
 * @param {number} categoryId
 * @param {Object} categoryData
 * @returns {Promise} API response
 */
export const updateCategory = async (categoryId, categoryData) => {
  const response = await apiClient.put(`/api/admin/categories/${categoryId}/`, categoryData);
  return response.data;
};

/**
 * Delete a category
 * @param {number} categoryId
 * @returns {Promise} API response
 */
export const deleteCategory = async (categoryId) => {
  const response = await apiClient.delete(`/api/admin/categories/${categoryId}/`);
  return response.data;
};

/**
 * Toggle category status (active/inactive)
 * @param {number} categoryId
 * @param {boolean} status
 * @returns {Promise} API response
 */
export const toggleCategoryStatus = async (categoryId, status) => {
  const response = await apiClient.patch(`/api/admin/categories/${categoryId}/toggle-status/`, {
    status,
  });
  return response.data;
};

// ============================================
// ORDERS
// ============================================

/**
 * Get all orders
 * @param {Object} params
 * @param {number} [params.page]
 * @param {number} [params.pageSize]
 * @param {string} [params.status]
 * @param {string} [params.search]
 * @param {string} [params.orderFilter] - Filter by order type: 'sale_agents', 'independent_service_provider', 'dependent_service_provider'
 * @returns {Promise} API response with orders list
 */
export const getAdminOrders = async ({ page = 1, pageSize = 10, status = '', search = '', orderFilter = '' } = {}) => {
  const params = {
    page,
    page_size: pageSize,
  };

  if (status) params.status = status;
  if (search) params.search = search;
  if (orderFilter) params.order_filter = orderFilter;

  const response = await apiClient.get('/apis/all-orders/', { params });
  return response.data;
};

/**
 * Update order status
 * @param {number} orderId
 * @param {string} status
 * @returns {Promise} API response
 */
export const updateOrderStatus = async (orderId, status) => {
  const response = await apiClient.patch(`/api/admin/orders/${orderId}/status/`, {
    status,
  });
  return response.data;
};

// ============================================
// TRANSACTION HISTORY
// ============================================

/**
 * Get transaction history
 * @param {Object} params
 * @param {number} [params.page]
 * @param {number} [params.pageSize]
 * @param {string} [params.search]
 * @returns {Promise} API response with transaction history
 */
export const getTransactionHistory = async ({ page = 1, pageSize = 10, search = '' } = {}) => {
  const response = await apiClient.get('/apis/transaction-history/', {
    params: {
      page,
      page_size: pageSize,
      search,
    },
  });
  return response.data;
};

// ============================================
// SPECIAL PRICING REQUESTS
// ============================================

export {
  getSalesAgentsWithRequests,
  getProductRequests,
  approveProductRequest,
  disapproveProductRequest,
  updateProductRequestApproval,
};

// ============================================
// MANUFACTURERS
// ============================================

/**
 * Get all manufacturers
 * @param {Object} params
 * @param {number} [params.page]
 * @param {number} [params.pageSize]
 * @param {string} [params.search]
 * @returns {Promise} API response with manufacturers list
 */
export const getManufacturers = async ({ page = 1, pageSize = 10, search = '' } = {}) => {
  const params = {
    page,
    page_size: pageSize,
  };

  if (search) params.search = search;

  const response = await apiClient.get('/api/manufacturer/', { params });
  return response.data;
};

/**
 * Create a new manufacturer
 * @param {Object} data
 * @param {string} data.first_name
 * @param {string} data.last_name
 * @param {string} data.email
 * @param {string} data.password
 * @param {string} data.phone_number
 * @param {string} data.company_name
 * @param {string} data.street_address
 * @param {string} data.city
 * @param {string} data.state
 * @param {string} data.zip_code
 * @returns {Promise} API response
 */
export const createManufacturer = async (data) => {
  const response = await apiClient.post('/api/manufacturer/', data);
  return response.data;
};

/**
 * Update manufacturer details
 * @param {number} id - Manufacturer ID
 * @param {Object} data - Updated data
 * @returns {Promise} API response
 */
export const updateManufacturer = async (id, data) => {
  const response = await apiClient.put('/api/manufacturer/', { id, ...data });
  return response.data;
};

/**
 * Update manufacturer status
 * @param {number} id - Manufacturer ID
 * @param {boolean} is_active - Active status
 * @returns {Promise} API response
 */
export const updateManufacturerStatus = async (id, is_active) => {
  const response = await apiClient.put('/api/manufacturer/', { id, is_active });
  return response.data;
};

// ============================================
// COA REQUESTS
// ============================================

/**
 * Get all COA requests
 * @param {Object} params
 * @param {number} [params.page]
 * @param {number} [params.pageSize]
 * @param {string} [params.search]
 * @returns {Promise} API response with COA requests list
 */
export const getCOARequests = async ({ page = 1, pageSize = 10, search = '' } = {}) => {
  const params = {
    page,
    page_size: pageSize,
  };

  if (search) params.search = search;

  const response = await apiClient.get('/api/coa-form/', { params });
  return response.data;
};
