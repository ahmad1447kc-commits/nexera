import { createSlice } from '@reduxjs/toolkit';

/**
 * Selected Product Slice
 * 
 * Stores the currently selected product when navigating from shop listing
 * to product detail page. This avoids making an additional API call
 * since product data is already available from the listing.
 * 
 * Also tracks whether the product is a "special product" (approved product
 * with requested_price) which uses fixed pricing instead of tier pricing.
 */

const initialState = {
  product: null,
  isSpecialProduct: false,
};

const selectedProductSlice = createSlice({
  name: 'selectedProduct',
  initialState,
  reducers: {
    setSelectedProduct: (state, action) => {
      // Accept object with { product, isSpecialProduct } or just product for backwards compat
      if (action.payload?.product !== undefined) {
        state.product = action.payload.product;
        state.isSpecialProduct = action.payload.isSpecialProduct || false;
      } else {
        state.product = action.payload;
        state.isSpecialProduct = false;
      }
    },
    clearSelectedProduct: (state) => {
      state.product = null;
      state.isSpecialProduct = false;
    },
  },
});

export const { setSelectedProduct, clearSelectedProduct } = selectedProductSlice.actions;

// Selectors
export const selectSelectedProduct = (state) => state.selectedProduct.product;
export const selectIsSpecialProduct = (state) => state.selectedProduct.isSpecialProduct;

export default selectedProductSlice.reducer;
