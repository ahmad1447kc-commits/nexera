/**
 * Service Provider API
 *
 * This file contains all API calls related to service provider management
 */

import apiClient from './config';

const SERVICE_PROVIDER_ENDPOINT = '/api/create-service-provider/';

/**
 * Create a new service provider
 * @param {number} salesAgentId - The ID of the sales agent (user_id)
 * @param {Object} providerData - Service provider data
 * @returns {Promise} API response
 */
export const createServiceProvider = async (salesAgentId, providerData) => {
    const response = await apiClient.post(SERVICE_PROVIDER_ENDPOINT, {
        user_id: salesAgentId,
        ...providerData
    });
    return response.data;
};

/**
 * Get all service providers for a sales agent
 * @param {number} salesAgentId - The ID of the sales agent (user_id)
 * @returns {Promise} API response with array of providers
 */
export const getServiceProviders = async (salesAgentId) => {
    // Get admin token from localStorage (for admin side) or auth_token (for sales agent side)
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.get(SERVICE_PROVIDER_ENDPOINT, {
        params: {
            user_id: salesAgentId
        },
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};

/**
 * Get a specific service provider's details
 * @param {number} salesAgentId - The ID of the sales agent (user_id)
 * @param {number} providerId - The ID of the service provider
 * @returns {Promise} API response with provider details
 */
export const getServiceProviderDetails = async (salesAgentId, providerId) => {
    const response = await apiClient.get(SERVICE_PROVIDER_ENDPOINT, {
        params: {
            user_id: salesAgentId,
            provider_id: providerId
        }
    });
    return response.data;
};

/**
 * Update a service provider
 * @param {number} salesAgentId - The ID of the sales agent (user_id)
 * @param {Object} updates - Fields to update (must include provider_id)
 * @returns {Promise} API response
 */
export const updateServiceProvider = async (salesAgentId, updates) => {
    // Extract provider_id from updates or use it directly
    const provider_id = updates.provider_id;

    if (!provider_id) {
        throw new Error('provider_id is required for updating a service provider');
    }

    const response = await apiClient.put(SERVICE_PROVIDER_ENDPOINT, {
        user_id: salesAgentId,
        provider_id: provider_id,
        ...updates
    });
    return response.data;
};

/**
 * Delete a service provider
 * @param {number} salesAgentId - The ID of the sales agent (user_id)
 * @param {number|Object} providerIdOrData - The provider_id or an object containing provider_id
 * @returns {Promise} API response
 */
export const deleteServiceProvider = async (salesAgentId, providerIdOrData) => {
    // Handle both number and object input
    const provider_id = typeof providerIdOrData === 'object'
        ? providerIdOrData.provider_id
        : providerIdOrData;

    if (!provider_id) {
        throw new Error('provider_id is required for deleting a service provider');
    }

    const response = await apiClient.delete(SERVICE_PROVIDER_ENDPOINT, {
        data: {
            user_id: salesAgentId,
            provider_id: provider_id
        }
    });
    return response.data;
};

/**
 * Approve a service provider
 * @param {number} salesAgentId - The ID of the sales agent (user_id)
 * @param {number} providerId - The ID of the service provider
 * @returns {Promise} API response
 */
export const approveServiceProvider = async (salesAgentId, providerId) => {
    return await updateServiceProvider(salesAgentId, {
        provider_id: providerId,
        approval_status: "approved",
        admin_approved: true,
        status: "active"
    });
};

/**
 * Disapprove a service provider
 * @param {number} salesAgentId - The ID of the sales agent (user_id)
 * @param {number} providerId - The ID of the service provider
 * @returns {Promise} API response
 */
export const disapproveServiceProvider = async (salesAgentId, providerId) => {
    return await updateServiceProvider(salesAgentId, {
        provider_id: providerId,
        approval_status: "disapproved",
        admin_approved: false,
        status: "pending"
    });
};

/**
 * Update service provider status (active/inactive)
 * @param {number} salesAgentId - The ID of the sales agent (user_id)
 * @param {number} providerId - The ID of the service provider
 * @param {string} status - New status ('active' or 'inactive')
 * @returns {Promise} API response
 */
export const updateServiceProviderStatus = async (salesAgentId, providerId, status) => {
    return await updateServiceProvider(salesAgentId, {
        provider_id: providerId,
        status: status
    });
};
