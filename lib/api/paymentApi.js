/**
 * Payment API
 *
 * This file contains all payment-related API functions
 */

import apiClient from './config';

/**
 * Get transaction details (saved cards) for a user
 * @param {number} userId - User ID
 * @param {string} role - User role (sales_agent, service_provider, independent_service_provider)
 * @returns {Promise} API response with customer profile and saved cards
 */
export const getTransactionDetails = async (userId, role) => {
    try {
        const response = await apiClient.get('/apis/transaction-details/', {
            params: {
                user_id: userId,
                role: role
            }
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};
