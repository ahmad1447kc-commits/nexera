import { createSlice } from '@reduxjs/toolkit';

/**
 * Cart Item Structure:
 * {
 *   id: string (unique cart item id: productId-strength)
 *   productId: string
 *   name: string
 *   image: string
 *   unitPrice: number (price per unit based on current tier)
 *   quantity: number (selected quantity)
 *   maxQuantity: number (maximum available quantity)
 *   strength: string
 *   category: string
 *   stockStatus: string
 *   sku: string (parent product SKU)
 *   child_sku: string (variant/strength SKU)
 *   basePrice: number (base price from product_detail.price for quantities below first tier)
 *   tierPrices: array (tier pricing structure for recalculation, empty for special products)
 *   isSpecialProduct: boolean (true = fixed price, no tier recalculation)
 * }
 */

// Helper function to calculate tier price
const calculateItemTierPrice = (tierPrices, quantity, basePrice = null) => {
  if (!tierPrices || tierPrices.length === 0) {
    return basePrice || null;
  }

  const applicableTier = tierPrices.find(tier => {
    const minQty = parseInt(tier.min_quantity) || 0;
    const maxQty = tier.max_quantity ? parseInt(tier.max_quantity) : null;

    if (maxQty === null || maxQty === undefined) {
      return quantity >= minQty;
    }

    return quantity >= minQty && quantity <= maxQty;
  });

  if (applicableTier) {
    return parseFloat(applicableTier.price_per_unit);
  }

  // Sort tiers by min_quantity to check if quantity is below or above tier ranges
  const sortedTiers = [...tierPrices].sort((a, b) =>
    parseInt(a.min_quantity) - parseInt(b.min_quantity)
  );

  const firstTierMinQty = parseInt(sortedTiers[0].min_quantity);

  // If quantity is BELOW the first tier's minimum, use the base price
  if (quantity < firstTierMinQty && basePrice !== null) {
    return basePrice;
  }

  // If quantity EXCEEDS all tier ranges, use the last tier's price (best discount)
  return parseFloat(sortedTiers[sortedTiers.length - 1].price_per_unit);
};

// Save cart to localStorage
const saveCartToLocalStorage = (state) => {
  if (typeof window === 'undefined') return;

  try {
    const serializedCart = JSON.stringify({
      items: state.items,
      totalItems: state.totalItems,
      subtotal: state.subtotal,
    });
    localStorage.setItem('nexera_cart', serializedCart);
  } catch (err) {
    console.error('Error saving cart to localStorage:', err);
  }
};

// Initial state - ALWAYS starts empty to match server-side rendering
// Cart will be loaded from localStorage after hydration via hydrate action
const initialState = {
  items: [],
  totalItems: 0,
  subtotal: 0,
  shippingCost: 0,
  freeShippingThreshold: 2000,
  isHydrated: false, // Flag to track if we've loaded from localStorage
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    /**
     * Hydrate cart from localStorage (client-side only)
     * This runs after the app mounts to avoid hydration mismatch
     */
    hydrateCart: (state) => {
      if (typeof window === 'undefined') return;

      try {
        const serializedCart = localStorage.getItem('nexera_cart');
        if (serializedCart) {
          const persistedCart = JSON.parse(serializedCart);
          state.items = persistedCart.items || [];
          state.totalItems = persistedCart.totalItems || 0;
          state.subtotal = persistedCart.subtotal || 0;
        }
        state.isHydrated = true;
      } catch (err) {
        console.error('Error hydrating cart from localStorage:', err);
        state.isHydrated = true;
      }
    },

    /**
     * Add item to cart or update quantity if already exists
     */
    addToCart: (state, action) => {
      const newItem = action.payload;

      // Create unique ID based on product and strength only
      const itemId = `${newItem.productId}-${newItem.strength}`;

      const existingItem = state.items.find(item => item.id === itemId);

      if (existingItem) {
        // Item already exists, update the quantity and recalculate tier price
        existingItem.quantity = newItem.quantity;
        existingItem.maxQuantity = newItem.maxQuantity;

        // Update basePrice if provided
        if (newItem.basePrice !== undefined) {
          existingItem.basePrice = newItem.basePrice;
        }

        // Recalculate tier price if tierPrices exist (only for regular products)
        if (!existingItem.isSpecialProduct && existingItem.tierPrices && existingItem.tierPrices.length > 0) {
          const newTierPrice = calculateItemTierPrice(
            existingItem.tierPrices,
            newItem.quantity,
            existingItem.basePrice
          );
          if (newTierPrice) {
            existingItem.unitPrice = newTierPrice;
          }
        }
      } else {
        // Add new item to cart
        state.items.push({
          ...newItem,
          id: itemId,
        });
      }

      // Recalculate totals
      cartSlice.caseReducers.calculateTotals(state);

      // Save to localStorage
      saveCartToLocalStorage(state);
    },

    /**
     * Remove item from cart by item ID
     */
    removeFromCart: (state, action) => {
      const itemId = action.payload;
      state.items = state.items.filter(item => item.id !== itemId);

      // Recalculate totals
      cartSlice.caseReducers.calculateTotals(state);

      // Save to localStorage
      saveCartToLocalStorage(state);
    },

    /**
     * Update quantity of a specific item
     */
    updateQuantity: (state, action) => {
      const { itemId, quantity } = action.payload;
      const item = state.items.find(item => item.id === itemId);

      if (item && quantity > 0 && quantity <= item.maxQuantity) {
        item.quantity = quantity;

        // Recalculate tier price based on new quantity (only for regular products)
        if (!item.isSpecialProduct && item.tierPrices && item.tierPrices.length > 0) {
          const newTierPrice = calculateItemTierPrice(
            item.tierPrices,
            quantity,
            item.basePrice
          );
          if (newTierPrice) {
            item.unitPrice = newTierPrice;
          }
        }
      }

      // Recalculate totals
      cartSlice.caseReducers.calculateTotals(state);

      // Save to localStorage
      saveCartToLocalStorage(state);
    },

    /**
     * Clear entire cart
     */
    clearCart: (state) => {
      state.items = [];
      state.totalItems = 0;
      state.subtotal = 0;

      // Save to localStorage
      saveCartToLocalStorage(state);
    },

    /**
     * Calculate cart totals (internal reducer)
     */
    calculateTotals: (state) => {
      let totalItems = 0;
      let subtotal = 0;

      state.items.forEach(item => {
        totalItems += 1; // Count number of different items
        const itemPrice = item.unitPrice || item.price; // Support both old and new format
        subtotal += itemPrice * item.quantity;
      });

      state.totalItems = totalItems;
      state.subtotal = subtotal;
    },

    /**
     * Apply promo code (placeholder for future implementation)
     */
    applyPromoCode: (state, action) => {
      // TODO: Implement promo code logic
      console.log('Promo code:', action.payload);
    },
  },
});

// Export actions
export const {
  hydrateCart,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyPromoCode,
} = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectTotalItems = (state) => state.cart.totalItems;
export const selectSubtotal = (state) => state.cart.subtotal;
export const selectShippingCost = (state) => state.cart.shippingCost;
export const selectFreeShippingThreshold = (state) => state.cart.freeShippingThreshold;

// Computed selectors
export const selectTotal = (state) => {
  const subtotal = selectSubtotal(state);
  const shipping = subtotal >= state.cart.freeShippingThreshold ? 0 : state.cart.shippingCost;
  return subtotal + shipping;
};

export const selectRemainingForFreeShipping = (state) => {
  const subtotal = selectSubtotal(state);
  const threshold = selectFreeShippingThreshold(state);
  return Math.max(0, threshold - subtotal);
};

export const selectShippingProgress = (state) => {
  const subtotal = selectSubtotal(state);
  const threshold = selectFreeShippingThreshold(state);
  return Math.min(100, (subtotal / threshold) * 100);
};

export const selectHasFreeShipping = (state) => {
  return selectRemainingForFreeShipping(state) <= 0;
};

// Export reducer
export default cartSlice.reducer;
