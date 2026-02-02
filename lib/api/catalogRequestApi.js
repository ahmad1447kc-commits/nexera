/**
 * Catalog Request API
 *
 * This file contains all API calls related to catalog pricing requests
 */

import apiClient from './config';

const CATALOG_REQUEST_ENDPOINT = '/api/product-price-request/';

/**
 * Submit a catalog pricing request
 * @param {number} salesAgentId - The ID of the sales agent (user_id)
 * @param {number} serviceProviderId - The ID of the service provider
 * @param {Array} products - Array of product pricing requests
 * @returns {Promise} API response
 */
export const submitCatalogRequest = async (salesAgentId, serviceProviderId, products) => {
    // Get auth token from localStorage
    const token = localStorage.getItem('auth_token');

    const response = await apiClient.post(CATALOG_REQUEST_ENDPOINT, {
        user_id: salesAgentId,
        service_provider_id: serviceProviderId,
        products
    }, {
        headers: {
            'Authorization': token
        }
    });

    return response.data;
};
