/**
 * Auth Slice - Redux State Management
 *
 * This slice manages authentication state across the application:
 * - User data (profile, role, approval status)
 * - Authentication token
 * - Loading states
 * - Auth actions (login, logout, etc.)
 */

import { createSlice } from '@reduxjs/toolkit';
import {
  getAuthToken,
  getAuthUser,
  saveAuthToken,
  saveAuthUser,
  clearAuth
} from '@/lib/utils/auth';

// ============================================
// INITIAL STATE
// ============================================

/**
 * Initialize state from localStorage
 * This ensures auth persists across page refreshes
 */
const initialState = {
  // User data from API
  user: null,

  // JWT token
  token: null,

  // Authentication status
  isAuthenticated: false,

  // Loading state for auth operations
  isLoading: false,

  // Error message if any
  error: null,

  // Flag to check if state has been hydrated from localStorage
  isHydrated: false,
};

// ============================================
// AUTH SLICE
// ============================================

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /**
     * Hydrate auth state from localStorage
     * This should be called once when app initializes
     */
    hydrateAuth: (state) => {
      const token = getAuthToken();
      const user = getAuthUser();

      console.log('[authSlice] Hydrating auth state from localStorage:', {
        hasToken: !!token,
        hasUser: !!user,
        userRole: user?.role,
        userEmail: user?.email,
      });

      if (token && user) {
        state.token = token;
        state.user = user;
        state.isAuthenticated = true;
        console.log('[authSlice] Auth hydration successful - user authenticated');
      } else {
        console.log('[authSlice] No auth data found in localStorage');
      }

      state.isHydrated = true;
    },

    /**
     * Set loading state for auth operations
     */
    setAuthLoading: (state, action) => {
      state.isLoading = action.payload;
      state.error = null;
    },

    /**
     * Handle successful login
     * Save token and user data to both Redux and localStorage
     */
    loginSuccess: (state, action) => {
      const { token, user } = action.payload;

      // Update Redux state
      state.token = token;
      state.user = user;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;

      // Persist to localStorage
      saveAuthToken(token);
      saveAuthUser(user);
    },

    /**
     * Handle login failure
     */
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },

    /**
     * Handle signup success
     * Note: User is not automatically logged in after signup
     */
    signupSuccess: (state) => {
      state.isLoading = false;
      state.error = null;
    },

    /**
     * Handle signup failure
     */
    signupFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    /**
     * Update user data
     * Used when user updates their profile
     */
    updateUser: (state, action) => {
      state.user = {
        ...state.user,
        ...action.payload,
      };

      // Update localStorage
      saveAuthUser(state.user);
    },

    /**
     * Handle logout
     * Clear all auth data from Redux and localStorage
     */
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;

      // Clear localStorage
      clearAuth();
    },

    /**
     * Clear error message
     */
    clearAuthError: (state) => {
      state.error = null;
    },
  },
});

// ============================================
// ACTIONS
// ============================================

export const {
  hydrateAuth,
  setAuthLoading,
  loginSuccess,
  loginFailure,
  signupSuccess,
  signupFailure,
  updateUser,
  logout,
  clearAuthError,
} = authSlice.actions;

// ============================================
// SELECTORS
// ============================================

/**
 * Select entire auth state
 */
export const selectAuth = (state) => state.auth;

/**
 * Select current user
 */
export const selectUser = (state) => state.auth.user;

/**
 * Select authentication token
 */
export const selectToken = (state) => state.auth.token;

/**
 * Select authentication status
 */
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;

/**
 * Select loading state
 */
export const selectAuthLoading = (state) => state.auth.isLoading;

/**
 * Select error message
 */
export const selectAuthError = (state) => state.auth.error;

/**
 * Select user role
 */
export const selectUserRole = (state) => state.auth.user?.role;

/**
 * Check if user is sales agent
 */
export const selectIsSalesAgent = (state) => state.auth.user?.role === 'sales_agent';

/**
 * Check if user is service provider
 */
export const selectIsServiceProvider = (state) => state.auth.user?.role === 'service_provider';

/**
 * Check if sales agent is approved by admin
 */
export const selectIsAdminApproved = (state) => state.auth.user?.admin_approved === true;

/**
 * Check if auth state has been hydrated from localStorage
 */
export const selectIsHydrated = (state) => state.auth.isHydrated;

/**
 * Check if user can access protected routes
 */
export const selectCanAccessProtectedRoutes = (state) => {
  const { isAuthenticated, user } = state.auth;

  if (!isAuthenticated || !user) {
    return false;
  }

  // Service providers can access once logged in
  if (user.role === 'service_provider') {
    return true;
  }

  // Sales agents need admin approval
  if (user.role === 'sales_agent') {
    return user.admin_approved === true;
  }

  return false;
};

// ============================================
// REDUCER
// ============================================

export default authSlice.reducer;
