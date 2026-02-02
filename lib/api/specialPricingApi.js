/**
 * Special Pricing API
 * API calls for special pricing requests management
 */

import apiClient from '@/lib/api/config';

// ============================================
// SPECIAL PRICING REQUESTS
// ============================================

/**
 * Get all sales agents with pricing requests
 * @param {Object} params
 * @param {number} [params.page] - Page number
 * @param {number} [params.pageSize] - Items per page
 * @returns {Promise} API response with agents list
 */
export const getSalesAgentsWithRequests = async ({ page = 1, pageSize = 10 } = {}) => {
  const response = await apiClient.get('/apis/sale-agents-with-requests/', {
    params: {
      page,
      page_size: pageSize,
    },
  });
  return response.data;
};

/**
 * Get product requests for a specific sale agent and service provider
 * @param {Object} params
 * @param {number} params.saleAgentId - Sales agent ID
 * @param {number} params.serviceProviderId - Service provider ID
 * @param {string} [params.status] - Status filter: 'pending' | 'approved' | 'disapproved'
 * @param {number} [params.page] - Page number
 * @param {number} [params.pageSize] - Items per page
 * @returns {Promise} API response with product requests
 */
export const getProductRequests = async ({
  saleAgentId,
  serviceProviderId,
  status = 'pending',
  page = 1,
  pageSize = 10,
} = {}) => {
  const response = await apiClient.get('/apis/product-requests/', {
    params: {
      sale_agent_id: saleAgentId,
      service_provider_id: serviceProviderId,
      status,
      page,
      page_size: pageSize,
    },
  });
  return response.data;
};

/**
 * Approve or disapprove a product request
 * @param {number} requestId - Product request ID
 * @param {boolean} approved - true to approve, false to disapprove
 * @returns {Promise} API response
 */
export const updateProductRequestApproval = async (requestId, approved) => {
  const response = await apiClient.post('/apis/product-request-approval/', {
    request_id: requestId,
    approved: approved,
  });
  return response.data;
};

/**
 * Approve a product request
 * @param {number} requestId - Product request ID
 * @returns {Promise} API response
 */
export const approveProductRequest = async (requestId) => {
  return updateProductRequestApproval(requestId, true);
};

/**
 * Disapprove a product request
 * @param {number} requestId - Product request ID
 * @returns {Promise} API response
 */
export const disapproveProductRequest = async (requestId) => {
  return updateProductRequestApproval(requestId, false);
};
