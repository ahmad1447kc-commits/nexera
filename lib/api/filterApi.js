/**
 * Filter API
 *
 * This file contains API calls related to product filters
 */
//asmin pannel

import apiClient, { API_ENDPOINTS } from './config';

// ============================================
// GET FILTER DATA
// ============================================

/**
 * Fetch filter data including categories with product counts and stock status
 * Sends user_id as query parameter, token is automatically added via interceptor
 *
 * @returns {Promise} API response with filter data
 */
export const getFilterData = async () => {
    // Get user data from localStorage
    const userStr = localStorage.getItem('auth_user');

    let userId = null;
    if (userStr) {
        try {
            const user = JSON.parse(userStr);
            userId = user.id;
        } catch (e) {
            console.error('Error parsing user data:', e);
        }
    }

    // Send user_id as query parameter, token is automatically added in Authorization header
    const response = await apiClient.get(API_ENDPOINTS.PRODUCT.FILTERS, {
        params: {
            user_id: userId
        }
    });

    return response.data;
};
