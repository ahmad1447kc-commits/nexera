/**
 * Subscriber API
 * 
 * This file contains all API calls related to newsletter subscription management
 */

import apiClient from './config';

const SUBSCRIBER_ENDPOINT = '/api/subscriber/';

/**
 * Subscribe to newsletter
 * @param {string} email - Email address to subscribe
 * @returns {Promise} API response
 */
export const subscribeNewsletter = async (email) => {
    const response = await apiClient.post(SUBSCRIBER_ENDPOINT, { email });
    return response.data;
};

/**
 * Get all subscribers (admin only)
 * @param {Object} params
 * @param {number} [params.page] - Page number
 * @param {number} [params.pageSize] - Items per page
 * @param {string} [params.search] - Search query for email
 * @returns {Promise} API response with subscribers list
 */
export const getSubscribers = async ({ page = 1, pageSize = 10, search = '' } = {}) => {
    const params = {
        page,
        page_size: pageSize,
    };

    if (search && search.trim()) {
        params.search = search.trim();
    }

    const response = await apiClient.get(SUBSCRIBER_ENDPOINT, { params });
    return response.data;
};
