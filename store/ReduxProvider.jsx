"use client"
import { useEffect, useRef } from 'react';
import { Provider, useDispatch } from 'react-redux';
import { store } from './store';
import { hydrateCart } from './slices/cartSlice';
import { hydrateAuth } from './slices/authSlice';
import { hydrateBehalfState } from './slices/behalfSlice';

/**
 * State Hydration Component
 *
 * Loads persisted state (cart, auth, behalf) from localStorage after component mounts.
 * This prevents hydration mismatches between server and client.
 */
function StateHydration() {
  const dispatch = useDispatch();
  const hasHydrated = useRef(false);

  useEffect(() => {
    // Only hydrate once on mount
    if (!hasHydrated.current) {
      console.log('[ReduxProvider] Starting state hydration from localStorage...');

      // Hydrate cart data
      dispatch(hydrateCart());
      console.log('[ReduxProvider] Cart hydrated');

      // Hydrate auth data
      dispatch(hydrateAuth());
      console.log('[ReduxProvider] Auth hydrated');

      // Hydrate behalf mode data
      dispatch(hydrateBehalfState());
      console.log('[ReduxProvider] Behalf mode hydrated');

      hasHydrated.current = true;
      console.log('[ReduxProvider] All state hydration completed');
    }
  }, [dispatch]);

  return null; // This component doesn't render anything
}

/**
 * Redux Provider Component
 *
 * This component wraps the application and provides the Redux store
 * to all child components. Must be a Client Component in Next.js 13+ app directory.
 *
 * Includes state hydration to load persisted data (cart, auth) from localStorage
 * after the app mounts (prevents SSR hydration errors).
 *
 * Usage: Wrap your root layout or specific sections that need Redux access
 */
export default function ReduxProvider({ children }) {
  return (
    <Provider store={store}>
      <StateHydration />
      {children}
    </Provider>
  );
}
