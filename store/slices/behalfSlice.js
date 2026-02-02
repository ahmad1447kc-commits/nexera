import { createSlice } from '@reduxjs/toolkit';
import { logout } from './authSlice';

const BEHALF_STORAGE_KEY = 'nexera_behalf';

// Load behalf state from localStorage
const loadBehalfFromStorage = () => {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(BEHALF_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Error loading behalf state from localStorage:', error);
    return null;
  }
};

// Save behalf state to localStorage
const saveBehalfToStorage = (behalfData) => {
  if (typeof window === 'undefined') return;
  try {
    if (behalfData) {
      localStorage.setItem(BEHALF_STORAGE_KEY, JSON.stringify(behalfData));
    } else {
      localStorage.removeItem(BEHALF_STORAGE_KEY);
    }
  } catch (error) {
    console.error('Error saving behalf state to localStorage:', error);
  }
};

const initialState = {
  isBehalfMode: false,
  serviceProvider: null, // { id, first_name, last_name, email, phone, ... }
  isHydrated: false,
};

const behalfSlice = createSlice({
  name: 'behalf',
  initialState,
  reducers: {
    hydrateBehalfState: (state) => {
      const storedBehalf = loadBehalfFromStorage();
      if (storedBehalf) {
        state.isBehalfMode = true;
        state.serviceProvider = storedBehalf;
      }
      state.isHydrated = true;
    },

    setBehalfMode: (state, action) => {
      const serviceProvider = action.payload;
      state.isBehalfMode = true;
      state.serviceProvider = serviceProvider;
      saveBehalfToStorage(serviceProvider);
    },

    updateBehalfServiceProvider: (state, action) => {
      const serviceProvider = action.payload;
      state.serviceProvider = serviceProvider;
      saveBehalfToStorage(serviceProvider);
    },

    clearBehalfMode: (state) => {
      state.isBehalfMode = false;
      state.serviceProvider = null;
      saveBehalfToStorage(null);
    },
  },
  extraReducers: (builder) => {
    // Clear behalf mode when user logs out
    builder.addCase(logout, (state) => {
      state.isBehalfMode = false;
      state.serviceProvider = null;
      saveBehalfToStorage(null);
    });
  },
});

export const {
  hydrateBehalfState,
  setBehalfMode,
  updateBehalfServiceProvider,
  clearBehalfMode,
} = behalfSlice.actions;

// Selectors
export const selectBehalfMode = (state) => state.behalf.isBehalfMode;
export const selectServiceProvider = (state) => state.behalf.serviceProvider;
export const selectIsBehalfHydrated = (state) => state.behalf.isHydrated;

export default behalfSlice.reducer;
