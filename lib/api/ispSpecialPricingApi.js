/**
 * ISP Special Pricing API
 * API calls for Independent Service Provider special pricing management
 */

import apiClient from '@/lib/api/config';

const ISP_SPECIAL_PRICING_ENDPOINT = '/api/admin-isp-product/';

/**
 * Submit special pricing for an Independent Service Provider
 * @param {number} adminId - The ID of the admin user
 * @param {number} ispId - The ID of the independent service provider
 * @param {Array} products - Array of product pricing data
 * @returns {Promise} API response
 */
export const submitISPSpecialPricing = async (adminId, ispId, products) => {
    const token = localStorage.getItem('auth_token');

    // Transform products array to match API format
    const productsPayload = products.map(product => ({
        product_id: product.productId,
        product_object: product.product_object,
        requested_price: product.requested_price,
        approval_status: 'approved'
    }));

    // Send all products in a single request
    const payload = {
        admin_id: adminId,
        independent_service_provider_id: ispId,
        products: productsPayload
    };

    console.log('ISP Special Pricing Payload:', payload);
    console.log('Admin ID:', adminId);

    const response = await apiClient.post(ISP_SPECIAL_PRICING_ENDPOINT, payload, {
        headers: {
            'Authorization': token
        }
    });

    return response.data;
};

/**
 * Get special pricing products for an Independent Service Provider
 * @param {number} ispId - The ID of the independent service provider
 * @param {number} page - Page number for pagination
 * @returns {Promise} API response with special pricing products
 */
export const getISPSpecialPricing = async (ispId, page = 1) => {
    const token = localStorage.getItem('auth_token');

    const response = await apiClient.get(ISP_SPECIAL_PRICING_ENDPOINT, {
        params: {
            independent_service_provider_id: ispId,
            page
        },
        headers: {
            'Authorization': token
        }
    });

    return response.data;
};

/**
 * Update special pricing for an ISP product
 * @param {number} requestId - The ID of the special pricing request
 * @param {Array} productObject - Updated product object array
 * @param {string} requestedPrice - Updated requested price
 * @param {string} approvalStatus - Updated approval status
 * @returns {Promise} API response
 */
export const updateISPSpecialPricing = async (requestId, productObject, requestedPrice, approvalStatus) => {
    const token = localStorage.getItem('auth_token');

    const response = await apiClient.put(ISP_SPECIAL_PRICING_ENDPOINT, {
        request_id: requestId,
        product_object: productObject,
        requested_price: requestedPrice,
        approval_status: approvalStatus
    }, {
        headers: {
            'Authorization': token
        }
    });

    return response.data;
};

/**
 * Delete special pricing for an ISP product
 * @param {number} deleteId - The ID of the special pricing to delete
 * @returns {Promise} API response
 */
export const deleteISPSpecialPricing = async (deleteId) => {
    const token = localStorage.getItem('auth_token');

    const response = await apiClient.get(ISP_SPECIAL_PRICING_ENDPOINT, {
        params: {
            delete_id: deleteId,
            action: 'delete'
        },
        headers: {
            'Authorization': token
        }
    });

    return response.data;
};
