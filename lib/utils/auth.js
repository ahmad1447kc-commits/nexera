/**
 * Authentication Utilities
 *
 * This file contains utility functions for managing authentication state:
 * - Token storage and retrieval
 * - User data persistence
 * - Auth state checks
 */

// ============================================
// CONSTANTS
// ============================================

const AUTH_TOKEN_KEY = 'auth_token';
const AUTH_USER_KEY = 'auth_user';

// ============================================
// TOKEN MANAGEMENT
// ============================================

/**
 * Save authentication token to localStorage
 * @param {string} token - JWT token from API
 */
export const saveAuthToken = (token) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  }
};

/**
 * Get authentication token from localStorage
 * @returns {string|null} Token or null if not found
 */
export const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  }
  return null;
};

/**
 * Remove authentication token from localStorage
 */
export const removeAuthToken = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
};

// ============================================
// USER DATA MANAGEMENT
// ============================================

/**
 * Save user data to localStorage
 * @param {Object} user - User object from API
 */
export const saveAuthUser = (user) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  }
};

/**
 * Get user data from localStorage
 * @returns {Object|null} User object or null if not found
 */
export const getAuthUser = () => {
  if (typeof window !== 'undefined') {
    const userStr = localStorage.getItem(AUTH_USER_KEY);
    try {
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Error parsing user data:', error);
      return null;
    }
  }
  return null;
};

/**
 * Remove user data from localStorage
 */
export const removeAuthUser = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_USER_KEY);
  }
};

// ============================================
// AUTH STATE CHECKS
// ============================================

/**
 * Check if user is authenticated
 * @returns {boolean} True if user has valid token
 */
export const isAuthenticated = () => {
  const token = getAuthToken();
  const user = getAuthUser();
  return !!(token && user);
};

/**
 * Check if user is a sales agent
 * @returns {boolean} True if user role is sales_agent
 */
export const isSalesAgent = () => {
  const user = getAuthUser();
  return user?.role === 'sales_agent';
};

/**
 * Check if user is a service provider
 * @returns {boolean} True if user role is service_provider
 */
export const isServiceProvider = () => {
  const user = getAuthUser();
  return user?.role === 'service_provider';
};

/**
 * Check if sales agent is approved by admin
 * @returns {boolean} True if admin_approved is true
 */
export const isAdminApproved = () => {
  const user = getAuthUser();
  return user?.admin_approved === true;
};

/**
 * Check if user can access protected routes
 * Sales agents need admin approval to access routes
 * @returns {boolean} True if user can access protected routes
 */
export const canAccessProtectedRoutes = () => {
  if (!isAuthenticated()) {
    return false;
  }

  // Service providers can access once logged in
  if (isServiceProvider()) {
    return true;
  }

  // Sales agents need admin approval
  if (isSalesAgent()) {
    return isAdminApproved();
  }

  return false;
};

// ============================================
// LOGOUT
// ============================================

/**
 * Clear all authentication data and local storage completely
 * This should be called on logout
 */
export const clearAuth = () => {
  if (typeof window !== 'undefined') {
    localStorage.clear();
  }
};
