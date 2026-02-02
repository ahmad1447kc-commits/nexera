import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import authReducer from './slices/authSlice';
import behalfReducer from './slices/behalfSlice';
import selectedProductReducer from './slices/selectedProductSlice';

/**
 * Redux Store Configuration
 *
 * This is the main Redux store that holds the entire state tree of the application.
 * Currently includes:
 * - cart: Shopping cart state management
 * - auth: Authentication and user state management
 * - behalf: Behalf mode state for sales agents placing orders for service providers
 * - selectedProduct: Selected product for detail page navigation
 *
 * Note: Next.js Fast Refresh handles hot reloading automatically.
 */
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    behalf: behalfReducer,
    selectedProduct: selectedProductReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types if needed in future
        ignoredActions: [],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});
