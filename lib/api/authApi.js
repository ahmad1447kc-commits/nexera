/**
 * Authentication API
 *
 * This file contains all API calls related to authentication
 */

import apiClient from './config';

// ============================================
// API ENDPOINTS
// ============================================

const AUTH_ENDPOINTS = {
    FORGOT_PASSWORD: '/api/forget-password/',
    VERIFY_OTP: '/api/verify-otp/',
    RESET_PASSWORD: '/api/reset-password/',
    LOGOUT: '/api/logout/',
};

// ============================================
// FORGOT PASSWORD FLOW
// ============================================

/**
 * Request password reset - sends OTP to email
 * @param {string} email - User's email address
 * @returns {Promise} API response
 */
export const forgotPassword = async (email) => {
    const response = await apiClient.post(AUTH_ENDPOINTS.FORGOT_PASSWORD, {
        email
    });
    return response.data;
};

/**
 * Verify OTP code
 * @param {string} email - User's email address
 * @param {string} otp - OTP code received via email
 * @returns {Promise} API response
 */
export const verifyOTP = async (email, otp) => {
    const response = await apiClient.post(AUTH_ENDPOINTS.VERIFY_OTP, {
        email,
        otp
    });
    return response.data;
};

/**
 * Reset password with new password
 * @param {string} email - User's email address
 * @param {string} newPassword - New password
 * @param {string} confirmPassword - Confirm password
 * @returns {Promise} API response
 */
export const resetPassword = async (email, newPassword, confirmPassword) => {
    const response = await apiClient.post(AUTH_ENDPOINTS.RESET_PASSWORD, {
        email,
        new_password: newPassword,
        confirm_password: confirmPassword
    });
    return response.data;
};

// ============================================
// LOGOUT
// ============================================

/**
 * Logout user and invalidate token
 * @param {string} email - User's email address
 * @returns {Promise} API response
 */
export const logout = async (email) => {
    const response = await apiClient.post(AUTH_ENDPOINTS.LOGOUT, {
        email
    });
    return response.data;
};
